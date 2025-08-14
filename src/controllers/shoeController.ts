// import { shoeService } from "../services/shoeService";
// import type { IShoeController } from "../types/shoeControllerType";
// import type { Cart, ShoeType } from "../types/shoeType";


// class ShoeController implements IShoeController {

//     getCart(): Cart {
//         return shoeService.getCart();
//     }
//     getShoes(): ShoeType[] {
//         return shoeService.getShoes();
//     }

//     addToCart(shoeId: number, quantity: number): void {
//         const shoe = this.getShoes().find(element => element.id === shoeId)
//         if(shoe){
//             shoeService.addToCart(shoe, quantity)
//         }
//     }

//     removeFromCart(shoeId: number): void {
//         shoeService.removeFromCart(shoeId)
//     }
// }