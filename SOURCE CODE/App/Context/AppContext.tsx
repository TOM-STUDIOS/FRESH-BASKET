import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from '../data/productsWithImages';

export const LOYALTY_TIERS = [
  { name: 'Bronze', minPoints: 0, maxPoints: 499, color: '#CD7F32', perks: ['5% cashback', 'Birthday bonus'] },
  { name: 'Silver', minPoints: 500, maxPoints: 1499, color: '#C0C0C0', perks: ['8% cashback', 'Free delivery x3/month', 'Priority support'] },
  { name: 'Gold', minPoints: 1500, maxPoints: 4999, color: '#FFD700', perks: ['12% cashback', 'Free delivery unlimited', 'Early access to deals', 'Dedicated support'] },
  { name: 'Platinum', minPoints: 5000, maxPoints: Infinity, color: '#E5E4E2', perks: ['15% cashback', 'Free delivery unlimited', 'Exclusive products', '24/7 concierge', 'Free gifts'] },
];

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface SavedItem {
  product: Product;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  pincode: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'confirmed' | 'picking' | 'out_for_delivery' | 'delivered';
  deliverySlot: string;
  address: Address;
  paymentMethod: string;
  discount: number;
}

interface User {
  email: string;
  name: string;
  phone?: string;
}

interface AppContextType {
  user: User | null;
  isAuthenticated: boolean;
  cart: CartItem[];
  savedItems: SavedItem[];
  wishlist: Set<number>;
  orders: Order[];
  addresses: Address[];
  selectedCategory: string;
  searchQuery: string;
  priceRange: [number, number];
  selectedRating: number;
  couponApplied: boolean;
  couponCode: string;
  login: (email: string, name: string) => void;
  logout: () => void;
  addAddress: (address: Address) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  toggleWishlist: (productId: number) => void;
  saveForLater: (productId: number) => void;
  moveToCart: (productId: number) => void;
  setSelectedCategory: (category: string) => void;
  setSearchQuery: (query: string) => void;
  setPriceRange: (range: [number, number]) => void;
  setSelectedRating: (rating: number) => void;
  applyCoupon: (code: string) => boolean;
  clearCart: () => void;
  placeOrder: (deliverySlot: string, address: Address, paymentMethod: string) => string;
  getCartTotal: () => number;
  getDiscount: () => number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: '1',
      label: 'Home',
      street: '14B, 3rd Cross, Koramangala 5th Block',
      city: 'Bengaluru, Karnataka',
      pincode: '560095',
      isDefault: true
    }
  ]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [selectedRating, setSelectedRating] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponCode, setCouponCode] = useState('');

  const isAuthenticated = !!user;

  const login = (email: string, name: string) => {
    setUser({ email, name });
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setWishlist(new Set());
    setSavedItems([]);
  };

  const addAddress = (address: Address) => {
    setAddresses(prev => [...prev, address]);
  };

  const updateAddress = (id: string, updatedAddress: Partial<Address>) => {
    setAddresses(prev =>
      prev.map(addr => (addr.id === id ? { ...addr, ...updatedAddress } : addr))
    );
  };

  const deleteAddress = (id: string) => {
    setAddresses(prev => prev.filter(addr => addr.id !== id));
  };

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.product.id === product.id);
      if (existing) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });
  };

  const saveForLater = (productId: number) => {
    const cartItem = cart.find(item => item.product.id === productId);
    if (cartItem) {
      setSavedItems(prev => [...prev, { product: cartItem.product }]);
      removeFromCart(productId);
    }
  };

  const moveToCart = (productId: number) => {
    const savedItem = savedItems.find(item => item.product.id === productId);
    if (savedItem) {
      addToCart(savedItem.product);
      setSavedItems(prev => prev.filter(item => item.product.id !== productId));
    }
  };

  const applyCoupon = (code: string): boolean => {
    if (code.toUpperCase() === 'FRESH20') {
      setCouponApplied(true);
      setCouponCode(code);
      return true;
    }
    return false;
  };

  const getCartTotal = (): number => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const getDiscount = (): number => {
    if (!couponApplied) return 0;
    return Math.round(getCartTotal() * 0.2);
  };

  const clearCart = () => {
    setCart([]);
    setCouponApplied(false);
    setCouponCode('');
  };

  const placeOrder = (deliverySlot: string, address: Address, paymentMethod: string): string => {
    const orderId = `FB${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: Order = {
      id: orderId,
      date: new Date().toISOString(),
      items: [...cart],
      total: getCartTotal() - getDiscount() + (getCartTotal() > 499 ? 0 : 49),
      status: 'confirmed',
      deliverySlot,
      address,
      paymentMethod,
      discount: getDiscount()
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return orderId;
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated,
        cart,
        savedItems,
        wishlist,
        orders,
        addresses,
        selectedCategory,
        searchQuery,
        priceRange,
        selectedRating,
        couponApplied,
        couponCode,
        login,
        logout,
        addAddress,
        updateAddress,
        deleteAddress,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        saveForLater,
        moveToCart,
        setSelectedCategory,
        setSearchQuery,
        setPriceRange,
        setSelectedRating,
        applyCoupon,
        clearCart,
        placeOrder,
        getCartTotal,
        getDiscount
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
