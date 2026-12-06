
import { describe, it, expect } from "vitest";

import cartReducer, {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  selectSubtotal,
  selectCartCount,
} from "./cartSlice";

describe("Cart Reducer Tests", () => {
  const product = {
    id: 1,
    title: "Test Product",
    price: 100,
  };

  it("should add a product", () => {
    const state = cartReducer(
      { items: [] },
      addToCart(product)
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);
  });

  it("should increase quantity", () => {
    const state = cartReducer(
      { items: [{ ...product, quantity: 1 }] },
      increaseQuantity(1)
    );

    expect(state.items[0].quantity).toBe(2);
  });

  it("should decrease quantity", () => {
    const state = cartReducer(
      { items: [{ ...product, quantity: 2 }] },
      decreaseQuantity(1)
    );

    expect(state.items[0].quantity).toBe(1);
  });

  it("should remove a product", () => {
    const state = cartReducer(
      { items: [{ ...product, quantity: 1 }] },
      removeFromCart(1)
    );

    expect(state.items).toHaveLength(0);
  });

  it("should calculate subtotal and cart count", () => {
    const state = {
      cart: {
        items: [{ ...product, quantity: 2 }],
      },
    };

    expect(selectSubtotal(state)).toBe(200);
    expect(selectCartCount(state)).toBe(2);
  });
});
