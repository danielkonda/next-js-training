import type { cartItem } from "../model/CartItem";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type GadgetState = {
    cart : cartItem[];
}

const initialState: GadgetState = {
    cart: []
}

// addToCart action => {type: "addToCart", payload: cartItem}
// removeFromCart action => {type: "removeFromCart", payload: cartItem}
// clearCart action => {type: "clearCart"}
// export const gadgetReducer = (state = initialState, action: any) => {
//     if (action.type === "addToCart" && action.payload) {
//         const cart = [...state.cart];
//         cart.push(action.payload);
//         return {cart: cart};
//     }
//     return state;
// }

const slice = createSlice({
    name: "gadgetsSlice",
    initialState,
    reducers: {
        addToCart: (state, action : PayloadAction<cartItem>) => {            
            state.cart.push(action.payload);            
        },
        removeFromCart: (state, action : PayloadAction<cartItem>) => {
            const index = state.cart.findIndex(item => item.product.id === action.payload.product.id);
            if (index !== -1) {
                state.cart.splice(index, 1);
            }
        },
        clearCart: (state) => {
            state.cart.splice(0, state.cart.length);
        }
    }
});

export const { addToCart, removeFromCart, clearCart } = slice.actions;
export const gadgetReducer = slice.reducer;

