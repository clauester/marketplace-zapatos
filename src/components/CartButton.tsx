import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import { Button } from "./ui/button";
import type {  ReactNode } from "react";
import type { Cart} from "../types/shoeType";
import CartElement from "./cartElement";
import { useNavigate } from "react-router-dom";
import { ScrollArea } from "./ui/scroll-area";

interface CartButtonProps {
    children: ReactNode,
    data: Cart

}
const CartButton = ({ children, data }: CartButtonProps) => {

    const navigate = useNavigate()
    return (

        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                {children}
            </DropdownMenuTrigger>

            <DropdownMenuContent className=" bg-gray-300 p-3 mt-2 mr-3  " align="start">
            <ScrollArea className="h-96  ">
                <DropdownMenuLabel className="font-semibold text-xl">Mi Carrito</DropdownMenuLabel>
                {data.items.length !== 0 ? data.items.map((value, key) => (
                    <DropdownMenuGroup key={key} className="">

                        <DropdownMenuItem className="min-w-64 mb-2">
                            <CartElement shoe={value.shoe} quantity={value.quantity} />
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                )) : <DropdownMenuItem>Aun no has agregado nada al carrito</DropdownMenuItem>}
                {data.items.length != 0 ?
                    <>
                        <DropdownMenuItem>Subtotal: ${data.subtotal.toFixed(2)} </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <Button className="w-full"
                            onClick={() => navigate('/checkout')}
                            >
                            Ir a Pagar
                        </Button>
                    </>
                    :
                    <Button className="w-full"
                    onClick={() => navigate('/')}
                    >
                        Ir a Comprar
                    </Button>}


                <DropdownMenuSeparator />


                        </ScrollArea>
            </DropdownMenuContent>
        </DropdownMenu>
    )

}

export default CartButton;