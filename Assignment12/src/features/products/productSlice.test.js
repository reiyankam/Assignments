
import { describe, it, expect, vi } from "vitest";
import { configureStore } from "@reduxjs/toolkit";
import productReducer, { fetchProducts } from "./productSlice";

describe("Product API Tests", () => {
  it("should fetch products successfully", async () => {
    const mockProducts = [
      {
        id: 1,
        title: "Test Product",
        price: 100,
        category: "electronics",
      },
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockProducts,
      })
    );

    const store = configureStore({
      reducer: { products: productReducer },
    });

    await store.dispatch(fetchProducts());

    const state = store.getState().products;

    expect(state.status).toBe("success");
    expect(state.ids).toContain(1);

    vi.unstubAllGlobals();
  });

  it("should handle API failure", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("Network error"))
    );

    const store = configureStore({
      reducer: { products: productReducer },
    });

    await store.dispatch(fetchProducts());

    const state = store.getState().products;

    expect(state.status).toBe("failed");
    expect(state.error).toBe("Network error");

    vi.unstubAllGlobals();
  });
});
