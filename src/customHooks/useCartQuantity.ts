import { useSelector } from "react-redux"
import type { RootState } from "../store"
import { useMemo, useState } from "react"
import type { Cart, CartItem } from "../types/shoeType"



export const useCartQuantity = (cart: CartItem[]): number  => {
    //const cart = useSelector((prop: RootState) => prop.shoes.cart.items)
    const [quantity, setQuantity] = useState<number>(0)
    
       useMemo(() => {
           setQuantity(cart.reduce((acumulador, currentVal) =>  acumulador + Number(currentVal.quantity),0))
       },[cart])
        
    return quantity
    

}