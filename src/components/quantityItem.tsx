import { useState } from "react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { useAddItem } from "../customHooks/useAddItem";
import type { ShoeType } from "../types/shoeType";

interface QuantitybuttonsProps {
    shoe: ShoeType,
    variant: "button" | "normal"
}

const Quantitybuttons: React.FC<QuantitybuttonsProps> = ({shoe, variant}) => {

    
    const {counter,  AddItem, RemoveItem } = useAddItem(shoe)

    const handleAddToCart = () => {
        AddItem()
        toast.success("Item Agregado Al Carrito", {
            description: `Nombre: ${shoe.title}, Cantidad: ${counter}`,
        })
    }

    const handlerRemoveItem = () =>{
        RemoveItem()
        toast.success("Item eliminado", {
            description:  `Nombre: ${shoe.title}, Cantidad: ${counter}`
        })
    }

    return (
        <div className="">

            <div className="flex gap-3 mt-2">
                <Button 
                className="rounded-4xl w-6 h-8 cursor-pointer" 
                onClick={() =>  handlerRemoveItem()}>
                        -
                    </Button>
                <input
                    type="text"
                    className="w-full text-center"
                    // onChange={(e) => setCounter(Number(e.target.value))}

                    value={counter}
                />
                <Button 
                className="rounded-4xl w-6 h-8 cursor-pointer" 
                onClick={() => handleAddToCart()}
                >
                    +
                    </Button>

            </div>
            {variant.includes("button")  && (<Button 
            className="cursor-pointer w-full mt-3" 
            onClick={() => handleAddToCart()} >
                Agregar a Carrito
                </Button>) }
            
        </div>
    )
}


export default Quantitybuttons;