
import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
} from "@reduxjs/toolkit";

const productAdapter = createEntityAdapter();

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("https://fakestoreapi.com/products");

      if (!response.ok) {
        throw new Error("Unable to fetch products");
      }

      const data = await response.json();

      if (!Array.isArray(data) || data.length === 0) {
        return rejectWithValue("No products available");
      }

      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const savedPreferences =
  typeof localStorage !== "undefined"
    ? JSON.parse(localStorage.getItem("shopease-preferences") || "{}")
    : {};

const initialState = productAdapter.getInitialState({
  loading: false,
  error: null,
  status: "idle",
  preferences: {
    search: savedPreferences.search || "",
    category: savedPreferences.category || "All",
    sort: savedPreferences.sort || "default",
  },
});

const productSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    setSearch(state, action) {
      state.preferences.search = action.payload;
    },

    setCategory(state, action) {
      state.preferences.category = action.payload;
    },

    setSort(state, action) {
      state.preferences.sort = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.status = "success";
        productAdapter.setAll(state, action.payload);
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export const { setSearch, setCategory, setSort } = productSlice.actions;

export const productSelectors = productAdapter.getSelectors(
  (state) => state.products
);

export default productSlice.reducer;
