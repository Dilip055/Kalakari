import { createSlice } from "@reduxjs/toolkit";

const CheckOutSlice = createSlice({
  name: "CheckOut",
  initialState: {
    shippingAddress: {},
  },
  reducers: {
    store_address: (state, action) => {
      state.shippingAddress = action.payload;
    },
  },
});

export const { store_address } = CheckOutSlice.actions;
export default CheckOutSlice.reducer;
export const selectShippingAddress = (state) => state.CheckOut.shippingAddress;
