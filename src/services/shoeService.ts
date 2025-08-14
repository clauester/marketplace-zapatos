import { shoesResponse } from "../lib/shoesData";
import {  type IShoeService } from "../types/shoeServiceType";
import type { Cart, ShoeType } from "../types/shoeType";

const shoesData = shoesResponse;

let cart: Cart = {items: [], subtotal: 0}

class ShoeService implements IShoeService{

    getShoes(): ShoeType[] {
        return shoesData
    }

    getCart(): Cart {
        return cart;
    }

    // addToCart(shoe: ShoeType, quantity: number): void {   
    //     const existingItem = cart.items.find(data => data.shoe.id === shoe.id) 
    //     if(existingItem){
    //         existingItem.quantity + quantity;
    //     }else{
    //         cart.items.push({shoe, quantity})
    //     }
    //     this.updateSubtotalCart

    // }

    // removeFromCart(shoeId: number): void {
    //     cart.items = cart.items.filter(item => item.shoe.id !== shoeId)
    //     this.updateSubtotalCart()

    // }

    // private updateSubtotalCart (): void  {
    //     cart.subtotal = cart.items.reduce((total,item) => total * item.shoe.price, 0)
    // }








}

export const shoeService = new ShoeService();