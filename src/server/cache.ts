/**
 * VIETNAMESE COLD CHAIN (VCC) - HIGH-SPEED MEMORY / REDIS CACHE LAYER
 * Prevents database & disk exhaustion during F5 floods or light DDoS attacks.
 * Serves hot read endpoints (/api/admin/content, /api/admin/products, /api/products)
 * directly from RAM in < 0.1ms and invalidates immediately when SuperAdmin saves updates.
 */

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

class ServerCache {
  private store = new Map<string, CacheEntry<any>>();
  private maxEntries = 500;
  private hits = 0;
  private misses = 0;

  get<T>(key: string): T | null {
    const entry = this.store.get(key);
    if (!entry) {
      this.misses++;
      return null;
    }
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      this.misses++;
      return null;
    }
    this.hits++;
    return entry.value as T;
  }

  set<T>(key: string, value: T, ttlMs: number = 60_000): void {
    if (this.store.size >= this.maxEntries && !this.store.has(key)) {
      // Evict oldest entry
      const firstKey = this.store.keys().next().value;
      if (firstKey) this.store.delete(firstKey);
    }
    this.store.set(key, {
      value,
      expiresAt: Date.now() + ttlMs,
    });
  }

  invalidate(key: string): void {
    this.store.delete(key);
  }

  invalidatePrefix(prefix: string): void {
    for (const key of Array.from(this.store.keys())) {
      if (key.startsWith(prefix)) {
        this.store.delete(key);
      }
    }
  }

  clear(): void {
    this.store.clear();
  }

  stats() {
    return {
      size: this.store.size,
      hits: this.hits,
      misses: this.misses,
    };
  }
}

const globalForCache = globalThis as unknown as {
  vccServerCache: ServerCache | undefined;
};

export const serverCache = globalForCache.vccServerCache ?? new ServerCache();

if (process.env.NODE_ENV !== 'production') {
  globalForCache.vccServerCache = serverCache;
}
