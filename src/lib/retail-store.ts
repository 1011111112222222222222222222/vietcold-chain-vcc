import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { RetailProduct, RETAIL_PRODUCTS } from './retail-products';

export interface RetailCartItem {
  productId: string;
  optionIndex: number;
  quantity: number;
}

export interface RetailOrder {
  orderId: string;
  createdAt: string;
  customer: {
    fullName: string;
    phone: string;
    address: string;
    city: string;
    note?: string;
  };
  items: Array<{
    productId: string;
    title: string;
    optionLabel: string;
    price: number;
    quantity: number;
  }>;
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  paymentMethod: 'cod' | 'vietqr' | 'shopee';
  status: 'pending' | 'confirmed' | 'shipping' | 'delivered';
}

interface RetailStoreState {
  cart: RetailCartItem[];
  isCartOpen: boolean;
  promoCode: string;
  discountAmount: number;
  orders: RetailOrder[];

  // Actions
  toggleCart: (open?: boolean) => void;
  addToCart: (productId: string, optionIndex: number, quantity?: number) => void;
  removeFromCart: (productId: string, optionIndex: number) => void;
  updateQuantity: (productId: string, optionIndex: number, quantity: number) => void;
  clearCart: () => void;
  applyPromo: (code: string) => { success: boolean; message: string };
  placeOrder: (
    customer: {
      fullName: string;
      phone: string;
      address: string;
      city: string;
      note?: string;
    },
    paymentMethod: 'cod' | 'vietqr' | 'shopee',
    customShippingFee?: number,
    resolvedItems?: Array<{
      productId: string;
      title: string;
      optionLabel: string;
      price: number;
      quantity: number;
    }>
  ) => RetailOrder;
}

export const useRetailStore = create<RetailStoreState>()(
  persist(
    (set, get) => ({
      cart: [
        // Default welcoming item
        { productId: 'retail-durian-fd', optionIndex: 0, quantity: 1 }
      ],
      isCartOpen: false,
      promoCode: '',
      discountAmount: 0,
      orders: [],

      toggleCart: (open) =>
        set((state) => ({ isCartOpen: open !== undefined ? open : !state.isCartOpen })),

      addToCart: (productId, optionIndex, quantity = 1) => {
        set((state) => {
          const existingIndex = state.cart.findIndex(
            (item) => item.productId === productId && item.optionIndex === optionIndex
          );

          if (existingIndex > -1) {
            const updated = [...state.cart];
            updated[existingIndex].quantity += quantity;
            return { cart: updated, isCartOpen: true };
          }

          return {
            cart: [...state.cart, { productId, optionIndex, quantity }],
            isCartOpen: true,
          };
        });
      },

      removeFromCart: (productId, optionIndex) => {
        set((state) => ({
          cart: state.cart.filter(
            (item) => !(item.productId === productId && item.optionIndex === optionIndex)
          ),
        }));
      },

      updateQuantity: (productId, optionIndex, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId, optionIndex);
          return;
        }

        set((state) => ({
          cart: state.cart.map((item) =>
            item.productId === productId && item.optionIndex === optionIndex
              ? { ...item, quantity }
              : item
          ),
        }));
      },

      clearCart: () => set({ cart: [], promoCode: '', discountAmount: 0 }),

      applyPromo: (code: string) => {
        const clean = code.trim().toUpperCase();
        if (clean === 'VCC10') {
          set({ promoCode: clean, discountAmount: 0.1 });
          return { success: true, message: 'Đã áp dụng mã VCC10: Giảm 10% tổng đơn hàng!' };
        }
        if (clean === 'FREESHIP') {
          set({ promoCode: clean, discountAmount: 25000 });
          return { success: true, message: 'Đã áp dụng mã FREESHIP: Miễn phí vận chuyển 25.000đ!' };
        }
        return { success: false, message: 'Mã ưu đãi không hợp lệ hoặc đã hết hạn.' };
      },

      placeOrder: (customer, paymentMethod, customShippingFee, resolvedItems) => {
        const state = get();
        const itemsWithDetails =
          resolvedItems && resolvedItems.length > 0
            ? resolvedItems
            : state.cart.map((cartItem) => {
                const product = RETAIL_PRODUCTS.find((p) => p.id === cartItem.productId);
                const option = product?.options[cartItem.optionIndex] || product?.options[0];
                return {
                  productId: cartItem.productId,
                  title: product?.name.vi || 'Nông sản sấy VCC',
                  optionLabel: option?.label || '',
                  price: option?.price || 0,
                  quantity: cartItem.quantity,
                };
              });

        const subtotal = itemsWithDetails.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const shippingFee = customShippingFee !== undefined ? customShippingFee : (subtotal >= 200000 ? 0 : 25000);
        
        let discount = 0;
        if (state.discountAmount < 1 && state.discountAmount > 0) {
          discount = Math.round(subtotal * state.discountAmount);
        } else if (state.discountAmount >= 1) {
          discount = state.discountAmount;
        }

        const total = Math.max(0, subtotal + shippingFee - discount);
        const orderId = `VCC-${Date.now().toString().slice(-6)}`;

        const newOrder: RetailOrder = {
          orderId,
          createdAt: new Date().toISOString(),
          customer,
          items: itemsWithDetails,
          subtotal,
          shippingFee,
          discount,
          total,
          paymentMethod,
          status: 'confirmed',
        };

        set((s) => ({
          orders: [newOrder, ...s.orders],
          cart: [],
          promoCode: '',
          discountAmount: 0,
          isCartOpen: false,
        }));

        return newOrder;
      },
    }),
    {
      name: 'vcc-retail-store',
      partialize: (state) => ({ cart: state.cart, orders: state.orders }),
    }
  )
);
