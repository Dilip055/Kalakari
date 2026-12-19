import { createSlice } from "@reduxjs/toolkit";

const FilterSlice = createSlice({
  name: "filter",
  initialState: {
    filterProducts: [],
    filterBrands: [],
    filterCategories: [],
    filterPriceRanges: [],
    searchValue: "",
  },
  reducers: {
    applyFilter: (state, action) => {
      const { price, category, brand, search, products } = action.payload;
      let filteredProducts = products;

      // Search by title
      if (search && search.trim() !== "") {
        filteredProducts = filteredProducts.filter((p) =>
          p.title?.toLowerCase().includes(search.toLowerCase())
        );
      }

      // Filter by category
      if (category.length > 0 && !category.includes("All")) {
        filteredProducts = filteredProducts.filter((p) =>
          category.includes(p.category)
        );
      }

      // Filter by brand
      if (brand.length > 0 && !brand.includes("All")) {
        filteredProducts = filteredProducts.filter((p) =>
          brand.includes(p.brand)
        );
      }

      // Filter by price range
      if (price.length > 0) {
        filteredProducts = filteredProducts.filter((product) =>
          price.some((range) => {
            const priceValue = product.price;
            switch (range) {
              case "Under ₹2500":
                return priceValue < 2500;
              case "₹5000 - ₹8000":
                return priceValue >= 5000 && priceValue <= 8000;
              case "₹8000 - ₹10000":
                return priceValue > 8000 && priceValue <= 10000;
              case "Above ₹10000":
                return priceValue > 10000;
              default:
                return true;
            }
          })
        );
      }

      // Set filtered state
      state.filterProducts = filteredProducts;
      state.searchValue = search;
      state.filterBrands = brand;
      state.filterCategories = category;
      state.filterPriceRanges = price;
    },
  },
});

export const { applyFilter } = FilterSlice.actions;

export const selectFilter = (state) => state.filter;
export const selectFilterProducts = (state) => state.filter.filterProducts;
export const selectFilterBrands = (state) => state.filter.filterBrands;
export const selectFilterCategories = (state) => state.filter.filterCategories;
export const selectFilterPriceRanges = (state) => state.filter.filterPriceRanges;

export default FilterSlice.reducer;
