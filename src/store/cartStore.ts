import { create } from "zustand";

interface CartItem {
  id: string; // Ürün varyantını tanımlamak için string yapıldı
  name: string;
  aroma: string;
  price: number;
  quantity: number;
  imgUrl: string;
  size: number | "";
  pieces: number;
}

interface CartStore {
  cartItems: CartItem[];
  cartCount: number;
  addToCart: (item: CartItem) => void;
  updateQuantity: (itemId: string, newQuantity: number) => void;
  removeFromCart: (itemId: string) => void;
}

export const useCartStore = create<CartStore>((set) => ({
  cartItems: [],
  cartCount: 0,

  addToCart: (item) =>
    set((state) => {
      // Aynı üründen sepet içinde zaten var mı?
      const existingItemIndex = state.cartItems.findIndex(
        (cartItem) =>
          cartItem.id === item.id && // Benzersiz ürün ID'sine göre kontrol
          cartItem.aroma === item.aroma &&
          cartItem.size === item.size
      );
      if (existingItemIndex !== -1) {
        // Mevcut ürünün miktarını artır
        const updatedItems = [...state.cartItems];
        updatedItems[existingItemIndex].quantity += item.quantity;

        return {
          cartItems: updatedItems,
          cartCount: state.cartCount + item.quantity,
        };
      }

      // Ürün yeni ise sepete ekle
      return {
        cartItems: [...state.cartItems, item],
        cartCount: state.cartCount + item.quantity,
      };
    }),

  removeFromCart: (itemId) =>
    set((state) => {
      // Sepette ürün bul ve kaldır
      const updatedItems = state.cartItems.filter(
        (cartItem) => cartItem.id !== itemId
      );

      // Yeni toplam miktarı hesapla
      const newCartCount = updatedItems.reduce(
        (total, cartItem) => total + cartItem.quantity,
        0
      );

      return {
        cartItems: updatedItems,
        cartCount: newCartCount,
      };
    }),
  updateQuantity: (itemId, newQuantity) =>
    set((state) => {
      const updatedItems = state.cartItems.map((cartItem) =>
        cartItem.id === itemId
          ? { ...cartItem, quantity: newQuantity }
          : cartItem
      );

      const newCartCount = updatedItems.reduce(
        (total, cartItem) => total + cartItem.quantity,
        0
      );

      return {
        cartItems: updatedItems,
        cartCount: newCartCount,
      };
    }),
}));
