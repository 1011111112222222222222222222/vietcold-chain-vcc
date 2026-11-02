export type OrderStatus =
  | 'pending'
  | 'contacting'
  | 'quoted'
  | 'closed'
  | 'completed'
  | 'cancelled';

export interface AppOrderItem {
  id: string;
  orderId: string;
  productId?: string | null;
  productTitleVi: string;
  productTitleEn: string;
  optionLabel?: string | null;
  packaging?: 'bulk' | 'oem' | 'sample' | string | null;
  unit?: string | null;
  quantity: number;
  price: number;
  customNotes?: string | null;
}

export interface AppOrder {
  id: string;
  orderNumber: string;
  orderType: 'B2B_RFQ' | 'B2C_RETAIL';
  status: OrderStatus;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCompany?: string | null;
  customerTaxId?: string | null;
  customerCountry?: string | null;
  address?: string | null;
  incoterms?: string | null;
  notes?: string | null;
  salesNotes?: string | null;
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  paymentMethod?: string | null;
  paymentStatus: 'unpaid' | 'paid' | 'refunded';
  userId?: string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
  items: AppOrderItem[];
}
