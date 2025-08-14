import type { ShoeType,Cart } from "./shoeType";


export interface IShoeService{
    getShoes(): ShoeType[],
    getCart(): Cart, 
    // addToCart(shoe: ShoeType, quantity: number): void,
    // removeFromCart(shoeId: number): void
}