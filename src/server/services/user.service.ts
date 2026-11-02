import prisma from '@/server/db';
import { hashPassword, verifyPassword, signToken } from '@/server/auth';
import { LoginInput, RegisterInput } from '@/server/validations/auth.schema';

export class UserService {
  /**
   * Authenticate user with email and password
   */
  static async login(input: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: input.email.toLowerCase().trim() },
    });

    if (!user) {
      throw new Error('INVALID_CREDENTIALS');
    }

    const isMatch = await verifyPassword(input.password, user.passwordHash);
    if (!isMatch) {
      throw new Error('INVALID_CREDENTIALS');
    }

    const token = signToken({
      userId: user.id,
      email: user.email,
      role: user.role as 'ADMIN' | 'MANAGER' | 'SALE' | 'CUSTOMER',
      name: user.name,
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        company: user.company,
        phone: user.phone,
        country: user.country,
      },
    };
  }

  /**
   * Register new customer account
   */
  static async register(input: RegisterInput) {
    const normalizedEmail = input.email.toLowerCase().trim();
    const existing = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existing) {
      throw new Error('EMAIL_ALREADY_EXISTS');
    }

    const passwordHash = await hashPassword(input.password);
    const user = await prisma.user.create({
      data: {
        email: normalizedEmail,
        passwordHash,
        name: input.name,
        company: input.company || null,
        taxId: input.taxId || null,
        phone: input.phone || null,
        country: input.country || 'Vietnam',
        address: input.address || null,
        role: 'CUSTOMER',
      },
    });

    const token = signToken({
      userId: user.id,
      email: user.email,
      role: 'CUSTOMER',
      name: user.name,
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        company: user.company,
        phone: user.phone,
        country: user.country,
      },
    };
  }

  /**
   * Get user profile by ID
   */
  static async getUserById(userId: string) {
    return prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        company: true,
        taxId: true,
        phone: true,
        country: true,
        address: true,
        createdAt: true,
      },
    });
  }
}
