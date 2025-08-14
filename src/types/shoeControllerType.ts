import type { ShoeType,Cart } from "./shoeType";


export interface IShoeController{
    getShoes(): ShoeType[],
    getCart(): Cart, 
    addToCart(shoeId: number, quantity: number): void,
    removeFromCart(shoeId: number): void
}