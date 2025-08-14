import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../store"
import type { ShoeType } from "../types/shoeType"
import { addToCart, removeFromCart } from "../slices/shoeSlice"
import { useState } from "react"


export const useAddItem = (shoe: ShoeType) => {
    const cart = useSelector((prop: RootState) => prop.shoes.cart)
    const foundedItem = cart.items.find((value) => value.shoe.id === shoe.id)
    const validation = foundedItem ? foundedItem.quantity : 0  
    const [counter, setCounter] = useState<number>(validation)
    
    
    const dispatch = useDispatch()


    const AddItem = (quantity = 1) =>{
        setCounter(counter + quantity)
        dispatch(addToCart({shoe: shoe, quantity: quantity }))
        
    }
    const RemoveItem =(quantity = 1) =>{
        setCounter(counter - quantity)
        dispatch(removeFromCart({shoe: shoe, quantity: quantity }))
        
    }

return {counter, setCounter, AddItem,RemoveItem}

}

