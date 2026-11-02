export type UserRole = 'ADMIN' | 'MANAGER' | 'SALE' | 'CUSTOMER';

export interface AppUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  company?: string | null;
  taxId?: string | null;
  phone?: string | null;
  country?: string | null;
  address?: string | null;
  createdAt?: Date | string;
}
