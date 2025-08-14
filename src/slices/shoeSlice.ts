
import type { Cart, CartItem, CartTotal, ShoeType } from "../types/shoeType"
import {createSlice, type PayloadAction} from "@reduxjs/toolkit"


interface ShoeState {
    shoes: ShoeType[],
    cart: Cart,
    cartTotal: CartTotal
}


const initialState :ShoeState ={
    shoes:[],
    cart: {items: [], subtotal: 0},
     cartTotal: {
        cart: { items: [], subtotal: 0 },
        shippingDelivery: 0,
        tax: 0,
        discount: 0,
        totalAmount: 0
    }
} 

const shoeSlice = createSlice({

    name: 'shoe',
    initialState,
    reducers: {
        // setShoes: (state, action: PayloadAction<ShoeType[]>) =>{
        //     state.shoes = action.payload;
        // },
        addToCart: (state, action: PayloadAction<CartItem>) =>{
            const existingItem = state.cart.items.find((data) => data.shoe.id === action.payload.shoe.id)
            if(existingItem){
                existingItem.quantity += action.payload.quantity;
                state.cart.subtotal += existingItem.shoe.price
            }else{
                state.cart.items.push(action.payload) ;
                state.cart.subtotal += action.payload.shoe.price
            }
            state.cartTotal = calculateCartTotal(state.cart);
        },
        removeFromCart: (state, action: PayloadAction<CartItem>) => {
            const existingItem = state.cart.items.find((data) => data.shoe.id === action.payload.shoe.id)
            // const actualQuantity = action.payload.quantity
            
            if(existingItem){
                if(existingItem.quantity === 1){
                    state.cart.items = state.cart.items.filter((item) => item.shoe.id !== action.payload.shoe.id)
                    state.cart.subtotal -= existingItem.shoe.price 
                }else{
                    existingItem.quantity -= 1
                    state.cart.subtotal -= existingItem.shoe.price
                }

            }
            state.cartTotal = calculateCartTotal(state.cart);
        },
       
    }

})

function calculateCartTotal(cart: Cart): CartTotal {
    const shippingDelivery = cart.items.length > 0 ? 10 : 0; // ejemplo: $10 de envío si hay items
    const tax = cart.subtotal * 0.12; // ejemplo: 12% IVA
    const discount = cart.subtotal > 100 ? 15 : 0; // ejemplo: descuento $15 si supera $100
    const totalAmount = cart.subtotal + shippingDelivery + tax - discount;

    return {
        cart,
        shippingDelivery,
        tax,
        discount,
        totalAmount
    };
}



export const {addToCart, removeFromCart} = shoeSlice.actions;
export const shoeReducer = shoeSlice.reducer;