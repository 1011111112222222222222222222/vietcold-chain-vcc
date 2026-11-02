import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Language } from './i18n';
import { Product, INITIAL_PRODUCTS } from './products-data';

export interface RfqCartItem {
  productId: string;
  quantity: number;
  packaging: 'bulk' | 'oem' | 'sample';
  unit: string;
  customNotes?: string;
}

export type RfqStatus = 
  | 'pending'      // Chờ Sales liên hệ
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
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;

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

      // Products
      products: INITIAL_PRODUCTS,
      addProduct: (product) => set((state) => ({
        products: [product, ...state.products],
      })),
      updateProduct: (product) => set((state) => ({
        products: state.products.map((p) => p.id === product.id ? product : p),
      })),
      deleteProduct: (id) => set((state) => ({
        products: state.products.filter((p) => p.id !== id),
      })),

      // Orders
      orders: [
        {
          id: 'RFQ-2026-8891',
          createdAt: new Date(Date.now() - 3600 * 1000 * 18).toISOString(),
          customer: {
            name: 'David Reynolds',
            company: 'Nordic Organic Imports Oy',
            email: 'procurement@nordicorganic.fi',
            phone: '+358 40 1234567',
            country: 'Phần Lan (Finland)',
            portOrAddress: 'Helsinki Seaport (CIF Helsinki)',
            incoterm: 'CIF',
            notes: 'Cần chứng nhận hữu cơ và phân tích độ ẩm từng lô hàng xuất khẩu.',
          },
          items: [
            {
              productId: 'durian-fd',
              productTitle: { vi: 'Sầu Riêng Sấy Thăng Hoa Nguyên Múi', en: 'Freeze-Dried Whole Durian Bites' },
              quantity: 500,
              unit: 'kg',
              packaging: 'bulk',
              customNotes: 'Đóng thùng carton 10kg, túi nhôm hút chân không',
            },
            {
              productId: 'yogurt-cube-fd',
              productTitle: { vi: 'Sữa Chua Sấy Thăng Hoa Viên Lập Phương', en: 'Freeze-Dried Probiotic Yogurt Cubes' },
              quantity: 200,
              unit: 'kg',
              packaging: 'oem',
              customNotes: 'Đóng gói hũ nhựa 80g nhãn riêng OEM',
            }
          ],
          status: 'contacting',
          salesNotes: 'Đã gửi COA và bảng giá FOB Cát Lái ngày 21/10. Đang chờ khách phản hồi về mẫu thử.',
        },
        {
          id: 'RFQ-2026-7240',
          createdAt: new Date(Date.now() - 3600 * 1000 * 48).toISOString(),
          customer: {
            name: 'Nguyễn Minh Hoàng',
            company: 'Công ty CP Phân phối Thực phẩm An Bình',
            email: 'hoangnm@anbinhfood.vn',
            phone: '0918 345 678',
            country: 'Việt Nam',
            portOrAddress: 'Kho Bình Dương, KCN VSIP 1',
            incoterm: 'EXW',
            notes: 'Hỏi thuê kho lạnh dải nhiệt -20°C cho 50 pallet hàng thuỷ sản.',
          },
          items: [
            {
              productId: 'cold-storage-facility',
              productTitle: { vi: 'Dịch Vụ Kho Lạnh & Chuỗi Cung Ứng Lạnh', en: 'Industrial Cold Storage & Cold Chain Services' },
              quantity: 50,
              unit: 'pallet',
              packaging: 'bulk',
              customNotes: 'Hợp đồng 6 tháng, cần theo dõi nhiệt độ realtime',
            }
          ],
          status: 'quoted',
          salesNotes: 'Đã báo đơn giá 18.000đ/pallet/ngày. Khách hẹn khảo sát kho ngày 24/10.',
        }
      ],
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
      currentUser: {
        id: 'usr_b2b_demo',
        email: 'partner@globalfoods.com',
        name: 'Trần Văn Hưng',
        company: 'Global Agri Food Partners',
        taxId: '0315892341',
        phone: '0903 888 999',
        country: 'Việt Nam',
        address: 'Tầng 12, Tòa nhà Bitexco, Q.1, TP.HCM',
        isAdmin: false,
      },
      loginUser: (email, pass) => {
        if (!email) return false;
        if (email.toLowerCase().includes('admin')) {
          set({
            currentUser: {
              id: 'usr_admin',
              email: 'admin@vietcoldchain.vn',
              name: 'VCC Admin Operator',
              company: 'Vietcold Chain Co., Ltd',
              phone: '0968.508.816',
              country: 'Việt Nam',
              isAdmin: true,
            }
          });
          return true;
        }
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
      name: 'vcc-platform-store',
      partialize: (state) => ({
        language: state.language,
        cart: state.cart,
        orders: state.orders,
        currentUser: state.currentUser,
      }),
    }
  )
);
