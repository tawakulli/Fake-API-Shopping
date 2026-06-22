import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  categories: [],
  status: "idle",
  error: null,
  searchTerm: "",
  selectedCategory: "all",
  sortBy: "featured",
};

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("https://fakestoreapi.com/products");

      if (!response.ok) {
        throw new Error("Could not load products from Fake Store API.");
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.products = action.payload;
        state.categories = [
          ...new Set(action.payload.map((product) => product.category)),
        ];
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload || "Something went wrong while loading products.";
      });
  },
});

export const { setSearchTerm, setSelectedCategory, setSortBy } =
  productSlice.actions;

export const selectVisibleProducts = (state) => {
  const { products, searchTerm, selectedCategory, sortBy } = state.products;
  const term = searchTerm.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term);
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return [...filtered].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating.rate - a.rating.rate;
    return b.rating.count - a.rating.count;
  });
};

export default productSlice.reducer;
