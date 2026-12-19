import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./CartSlice";
import CheckOutSlice from "./CheckOutSlice";
import ProductSlice from "./ProductSlice";
import OrderSlice from "./OrderSlice";
import FilterSlice from "./FilterSlice";
const MyStore = configureStore({
    reducer: {
        cart : cartSlice,
        CheckOut: CheckOutSlice,
        product: ProductSlice,
        order: OrderSlice,
        filter: FilterSlice
}})

export default MyStore;