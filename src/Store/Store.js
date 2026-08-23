import { create } from "zustand";

const useStore = create((set) => ({
  products: [],
  cart: [],
  wishlist: [],

  addProduct: (product) =>
    set((state) => ({
      products: [...state.products, product],
    })),

  addToCart: (product) =>
    set((state) => {
      const existingProduct = state.cart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }

      return {
        cart: [
          ...state.cart,
          {
            ...product,
            quantity: 1,
          },
        ],
      };
    }),

  addToWishlist: (product) =>
    set((state) => {
      const alreadyExists = state.wishlist.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) {
        return state;
      }

      return {
        wishlist: [...state.wishlist, product],
      };
    }),

  increaseQuantity: (id) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ),
    })),

  decreaseQuantity: (id) =>
    set((state) => ({
      cart: state.cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0),
    })),
}));

export default useStore;