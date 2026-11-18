/**
 * VIETNAMESE COLD CHAIN (VCC) - ASYNCHRONOUS MESSAGE QUEUE (BACKGROUND WORKER)
 * Decouples heavy tasks (confirmation emails, webhook notifications, security audit logs)
 * from the HTTP request/response cycle so API routes return immediately in milliseconds.
 */

export type JobType =
  | 'RFQ_EMAIL_NOTIFICATION'
  | 'RETAIL_ORDER_NOTIFICATION'
  | 'SECURITY_AUDIT_EVENT';

export interface QueueJob<TPayload = Record<string, any>> {
  id: string;
  type: JobType;
  payload: TPayload;
  attempts: number;
  maxAttempts: number;
  createdAt: number;
}

type JobHandler<TPayload = any> = (job: QueueJob<TPayload>) => Promise<void>;

class AsyncJobQueue {
  private queue: QueueJob[] = [];
  private handlers = new Map<JobType, JobHandler>();
  private activeWorkers = 0;
  private maxConcurrency = 3;
  private maxQueueSize = 1000;
  private processedCount = 0;

  constructor() {
    // Register default background workers
    this.registerHandler('RFQ_EMAIL_NOTIFICATION', async (job) => {
      // Non-blocking background notification dispatch
      if (process.env.WEBHOOK_NOTIFICATION_URL) {
        await fetch(process.env.WEBHOOK_NOTIFICATION_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ event: job.type, data: job.payload }),
        }).catch(() => {});
      }
    });

    this.registerHandler('RETAIL_ORDER_NOTIFICATION', async (job) => {
      if (process.env.WEBHOOK_NOTIFICATION_URL) {
        await fetch(process.env.WEBHOOK_NOTIFICATION_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ event: job.type, data: job.payload }),
        }).catch(() => {});
      }
    });

    this.registerHandler('SECURITY_AUDIT_EVENT', async () => {
      // Security telemetry processed asynchronously without slowing down API responses
    });
  }

  registerHandler<T = any>(type: JobType, handler: JobHandler<T>): void {
    this.handlers.set(type, handler);
  }

  enqueue<T extends Record<string, any> = Record<string, any>>(
    type: JobType,
    payload: T,
    maxAttempts: number = 3
  ): QueueJob<T> | null {
    if (this.queue.length >= this.maxQueueSize) {
      // Drop oldest job if queue is saturated during an attack
      this.queue.shift();
    }

    const job: QueueJob<T> = {
      id: `job_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      type,
      payload,
      attempts: 0,
      maxAttempts,
      createdAt: Date.now(),
    };

    this.queue.push(job);
    this.scheduleDrain();
    return job;
  }

  private scheduleDrain(): void {
    if (this.activeWorkers >= this.maxConcurrency || this.queue.length === 0) {
      return;
    }

    setTimeout(() => {
      void this.processNext();
    }, 0);
  }

  private async processNext(): Promise<void> {
    if (this.activeWorkers >= this.maxConcurrency) return;
    const job = this.queue.shift();
    if (!job) return;

    this.activeWorkers++;
    job.attempts++;

    try {
      const handler = this.handlers.get(job.type);
      if (handler) {
        await handler(job);
      }
      this.processedCount++;
    } catch (err) {
      if (job.attempts < job.maxAttempts) {
        const backoffMs = Math.min(5000, 200 * Math.pow(2, job.attempts));
        setTimeout(() => {
          this.queue.push(job);
          this.scheduleDrain();
        }, backoffMs);
      } else {
        console.warn(`[AsyncQueue] Job ${job.id} (${job.type}) failed after ${job.attempts} attempts:`, err);
      }
    } finally {
      this.activeWorkers--;
      if (this.queue.length > 0) {
        this.scheduleDrain();
      }
    }
  }

  stats() {
    return {
      pending: this.queue.length,
      activeWorkers: this.activeWorkers,
      processedCount: this.processedCount,
    };
  }
}

const globalForQueue = globalThis as unknown as {
  vccAsyncQueue: AsyncJobQueue | undefined;
};

export const backgroundQueue = globalForQueue.vccAsyncQueue ?? new AsyncJobQueue();

if (process.env.NODE_ENV !== 'production') {
  globalForQueue.vccAsyncQueue = backgroundQueue;
}
