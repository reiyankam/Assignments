export const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Dispatched Action:", action.type);

  const result = next(action);

  console.log("Updated State:", store.getState());

  return result;
};

export const persistenceMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  if (
    action.type.startsWith("cart/") ||
    action.type.startsWith("auth/") ||
    action.type.startsWith("products/set")
  ) {
    const state = store.getState();

    localStorage.setItem("shopease-cart", JSON.stringify(state.cart));
    localStorage.setItem("shopease-auth", JSON.stringify(state.auth));
    localStorage.setItem(
      "shopease-preferences",
      JSON.stringify(state.products.preferences)
    );
  }

  return result;
};