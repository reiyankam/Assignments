import { createSelector } from "@reduxjs/toolkit";
import { productSelectors } from "./productSlice";

export const selectAllProducts = productSelectors.selectAll;

export const selectProductById = productSelectors.selectById;

export const selectPreferences = (state) =>
  state.products.preferences;

export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectPreferences],
  (products, preferences) => {
    let result = [...products];

    if (preferences.search) {
      result = result.filter((product) =>
        product.title
          .toLowerCase()
          .includes(preferences.search.toLowerCase())
      );
    }

    if (preferences.category !== "All") {
      result = result.filter(
        (product) => product.category === preferences.category
      );
    }

    if (preferences.sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (preferences.sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (preferences.sort === "rating") {
      result.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return result;
  }
);

export const selectCategories = createSelector(
  [selectAllProducts],
  (products) => [
    "All",
    ...new Set(products.map((product) => product.category)),
  ]
);