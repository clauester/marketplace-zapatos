import { useSelector } from "react-redux";
import type { RootState } from "../store";
import CartElement from "./cartElement";


const CartList = () => {

    const cart = useSelector((state: RootState ) => state.shoes.cart)

return(
    <div className="flex flex-col gap-2 ">
        {cart.items.map((item) => (
            < CartElement  shoe={item.shoe} quantity={item.quantity} />
        ))}
        
    </div>
)


}

export default CartList;