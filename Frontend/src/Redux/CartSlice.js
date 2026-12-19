import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cartItems: [],
        wishListItems: [], 
        totalPrice: 0,
        totalQuantity: 0,
    },
    reducers: {
        addToCart: (state, action) => {
            const ItemIndex = state.cartItems.findIndex((item) => item.id === action.payload.id);
            if (ItemIndex === -1) {
                state.cartItems.push({ ...action.payload, qty: 1 });
                toast.success("Product Added to Cart");
            } else {
                toast.info("Product already in cart");
            }
        },
        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter((item) => item.id !== action.payload.id);
            toast.warn("Product Removed from Cart");
        },
        updateCart: (state, action) => {
            const ItemIndex = state.cartItems.findIndex((item) => item.id === action.payload.id);
            if (ItemIndex !== -1) {
                state.cartItems[ItemIndex].qty = action.payload.qty;
            }
        },

        clearCart: (state) => {
            state.cartItems = [];
            state.totalPrice = 0;
            toast.success("Cart cleared!");
        },
        increaseQuantity: (state, action) => {
            const ItemIndex = state.cartItems.findIndex((item) => item.id === action.payload.id);
            if (ItemIndex !== -1 && state.cartItems[ItemIndex].qty < action.payload.stock) {
                state.cartItems[ItemIndex].qty++;
            } else {
                toast.error(`Only ${action.payload.stock} items are in stock`);
            }
        },
        decreaseQuantity: (state, action) => {
            const ItemIndex = state.cartItems.findIndex((item) => item.id === action.payload.id);
            if (ItemIndex !== -1 && state.cartItems[ItemIndex].qty > 1) {
                state.cartItems[ItemIndex].qty--;
            } else {
                state.cartItems[ItemIndex].qty = 1;
                
            }
        },
        TotalPrice: (state) => {
            const total = state.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
            state.totalPrice = total;
            
        },
        addToWishList: (state, action) => {
            const ItemIndex = state.wishListItems.findIndex((item) => item.id === action.payload.id);
            if (ItemIndex === -1) {
                state.wishListItems.push({ ...action.payload, qty: 1 });
                toast.success("Product Added to Wishlist");
            } else {
                toast.info("Product already in wishlist");
            }
        },
        removeFromWishList: (state, action) => {
            state.wishListItems = state.wishListItems.filter((item) => item.id !== action.payload.id);
            toast.info("Item removed from wishlist!");
        },
        moveToCart: (state, action) => {
            const product = state.wishListItems.find(item => item.id === action.payload);
            if (product) {
                const cartIndex = state.cartItems.findIndex(item => item.id === product.id);
                if (cartIndex === -1) {
                    state.cartItems.push({ ...product, qty: 1 });
                    toast.success(`${product.title} moved to cart!`);
                } else {
                    toast.info(`${product.title} is already in the cart`);
                }
                state.wishListItems = state.wishListItems.filter(item => item.id !== action.payload);
            }
        },
        
    }
});

export const { 
    addToCart, removeFromCart, clearCart, 
    increaseQuantity, decreaseQuantity, 
    addToWishList, removeFromWishList ,
    moveToCart, TotalPrice, updateCart,
} = cartSlice.actions;

export default cartSlice.reducer;

export const selectCartItems = (state) => state.cart.cartItems;
export const selectWishListItems = (state) => state.cart.wishListItems;
export const selectTotalPrice = (state) => state.cart.totalPrice;
