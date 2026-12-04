import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Language } from './i18n';
import { Product, INITIAL_PRODUCTS } from './products-data';
import { SiteCmsContent, DEFAULT_CMS_CONTENT } from './cms-content';

export interface RfqCartItem {
  productId: string;
  quantity: number;
  packaging: 'bulk' | 'oem' | 'sample';
  unit: string;
  customNotes?: string;
}

export type RfqStatus = 
  | 'pending'      // Chờ Sales liên hệ
  | 'confirmed'    // Đã xác nhận
  | 'preparing'    // Đang chuẩn bị hàng
  | 'shipping'     // Đang giao hàng
  | 'delivered'    // Đã giao hàng
  | 'contacting'   // Sales đang liên hệ
  | 'quoted'       // Đã gửi báo giá
  | 'closed'       // Đã chốt đơn & hẹn giao
  | 'completed'    // Hoàn tất
  | 'cancelled';   // Đã hủy

export interface RfqOrder {
  id: string;
  createdAt: string;
  customer: {
    name: string;
    company: string;
    email: string;
    phone: string;
    country: string;
    portOrAddress?: string;
    incoterm?: string;
    notes?: string;
  };
  items: Array<{
    productId: string;
    productTitle: { vi: string; en: string };
    quantity: number;
    unit: string;
    packaging: 'bulk' | 'oem' | 'sample';
    customNotes?: string;
  }>;
  status: RfqStatus;
  salesNotes?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  company: string;
  taxId?: string;
  phone: string;
  country: string;
  address?: string;
  isAdmin?: boolean;
}

interface AppState {
  language: Language;
  setLanguage: (lang: Language) => void;

  // Cart / RFQ Basket
  cart: RfqCartItem[];
  isDrawerOpen: boolean;
  toggleDrawer: (open?: boolean) => void;
  addToCart: (item: RfqCartItem) => void;
  removeFromCart: (productId: string) => void;
  updateCartItem: (productId: string, updates: Partial<RfqCartItem>) => void;
  clearCart: () => void;

  // Products
  products: Product[];
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;

  // CMS Content (All Website Text)
  cmsContent: SiteCmsContent;
  updateCmsContent: (updates: Partial<SiteCmsContent>) => void;
  resetCmsContent: () => void;

  // Orders / RFQ
  orders: RfqOrder[];
  submitRfq: (customer: RfqOrder['customer'], customItems?: RfqOrder['items']) => RfqOrder;
  updateRfqStatus: (id: string, status: RfqStatus, salesNotes?: string) => void;

  // Auth
  currentUser: UserProfile | null;
  loginUser: (email: string, pass: string) => boolean;
  registerUser: (profile: Omit<UserProfile, 'id'>) => boolean;
  logoutUser: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      language: 'vi',
      setLanguage: (lang) => set({ language: lang }),

      // Cart
      cart: [],
      isDrawerOpen: false,
      toggleDrawer: (open) => set((state) => ({ 
        isDrawerOpen: open !== undefined ? open : !state.isDrawerOpen 
      })),
      addToCart: (item) => set((state) => {
        const existingIdx = state.cart.findIndex((i) => i.productId === item.productId);
        if (existingIdx > -1) {
          const newCart = [...state.cart];
          newCart[existingIdx] = {
            ...newCart[existingIdx],
            quantity: newCart[existingIdx].quantity + item.quantity,
            packaging: item.packaging,
            customNotes: item.customNotes || newCart[existingIdx].customNotes,
          };
          return { cart: newCart, isDrawerOpen: true };
        }
        return { cart: [...state.cart, item], isDrawerOpen: true };
      }),
      removeFromCart: (productId) => set((state) => ({
        cart: state.cart.filter((i) => i.productId !== productId),
      })),
      updateCartItem: (productId, updates) => set((state) => ({
        cart: state.cart.map((item) => 
          item.productId === productId ? { ...item, ...updates } : item
        ),
      })),
      clearCart: () => set({ cart: [] }),

      // Products (dynamically loaded from PostgreSQL)
      products: [],
      setProducts: (products) => set({ products }),
      addProduct: (product) => set((state) => ({
        products: [product, ...state.products],
      })),
      updateProduct: (product) => set((state) => ({
        products: state.products.map((p) => p.id === product.id ? product : p),
      })),
      deleteProduct: (id) => set((state) => ({
        products: state.products.filter((p) => p.id !== id),
      })),

      // CMS Content (dynamically loaded from PostgreSQL)
      cmsContent: DEFAULT_CMS_CONTENT,
      updateCmsContent: (updates) => set((state) => ({
        cmsContent: { ...state.cmsContent, ...updates }
      })),
      resetCmsContent: () => set({ cmsContent: DEFAULT_CMS_CONTENT }),

      // Orders (managed directly in PostgreSQL)
      orders: [],
      submitRfq: (customer, customItems) => {
        const state = get();
        const year = new Date().getFullYear();
        const randomDigits = Math.floor(1000 + Math.random() * 9000);
        const rfqId = `RFQ-${year}-${randomDigits}`;

        let rfqItems: RfqOrder['items'] = [];
        if (customItems && customItems.length > 0) {
          rfqItems = customItems;
        } else {
          rfqItems = state.cart.map((item) => {
            const product = state.products.find((p) => p.id === item.productId);
            return {
              productId: item.productId,
              productTitle: product ? product.title : { vi: item.productId, en: item.productId },
              quantity: item.quantity,
              unit: item.unit,
              packaging: item.packaging,
              customNotes: item.customNotes,
            };
          });
        }

        const newOrder: RfqOrder = {
          id: rfqId,
          createdAt: new Date().toISOString(),
          customer,
          items: rfqItems,
          status: 'pending',
          salesNotes: 'Mới gửi từ giao diện web - Đang chờ Sales tiếp nhận phân công.',
        };

        set((prevState) => ({
          orders: [newOrder, ...prevState.orders],
          cart: [], // Clear cart upon submission
          isDrawerOpen: false,
        }));

        return newOrder;
      },
      updateRfqStatus: (id, status, salesNotes) => set((state) => ({
        orders: state.orders.map((o) => 
          o.id === id 
            ? { ...o, status, ...(salesNotes !== undefined ? { salesNotes } : {}) }
            : o
        ),
      })),

      // Auth
      currentUser: null,
      loginUser: (email, pass) => {
        if (!email) return false;
        set({
          currentUser: {
            id: 'usr_' + Date.now(),
            email,
            name: email.split('@')[0],
            company: 'Đối tác Thương mại B2B',
            phone: '0900000000',
            country: 'Việt Nam',
            isAdmin: false,
          }
        });
        return true;
      },
      registerUser: (profile) => {
        set({
          currentUser: {
            ...profile,
            id: 'usr_' + Date.now(),
            isAdmin: false,
          }
        });
        return true;
      },
      logoutUser: () => set({ currentUser: null }),
    }),
    {
      name: 'vcc-platform-store-v4',
      partialize: (state) => ({
        language: state.language,
        cart: state.cart,
        cmsContent: state.cmsContent,
        orders: state.orders,
        currentUser: state.currentUser,
      }),
    }
  )
);
