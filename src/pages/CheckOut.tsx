import { useSelector } from "react-redux";
import CartList from "../components/cartList";
import HomeLayout from "../layouts/homeLayout";
import type { RootState } from "../store";
import { Button } from "../components/ui/button";


const CheckOut = () => {

    const cartTotal = useSelector((state: RootState ) => state.shoes.cartTotal)

    return (
        <HomeLayout>
            <div className="w-full flex justify-between my-4">
                <div className="">
                    <h1 className="text-4xl font-semibold">Your Bag</h1>
                    <div className="mt-5">
                    <CartList />

                    </div>
                </div>
                <div className=" w-72 ">
                    <h1 className="text-4xl font-semibold">Summary</h1>
                    <div className="grid gap-4 my-4">
                        <div className="flex justify-between"><p>Subotal </p> <p>${cartTotal.cart.subtotal.toFixed(2)}</p></div>
                        <div className="flex justify-between"><p>Shipping and Delivery </p> <p>${cartTotal.shippingDelivery.toFixed(2)}</p></div>
                        <div className="flex justify-between"><p>Tax </p> <p>${cartTotal.tax.toFixed(2)}</p></div>
                        <div className="flex justify-between"><p>Discount</p> <p className="text-red-500">-${cartTotal.discount.toFixed(2)}</p></div>
                        <div className="flex justify-between"><p>Total</p> <p>${cartTotal.totalAmount.toFixed(2)}</p></div>
                    </div>
                    <Button className="w-full">CheckOut</Button>
                    
                </div>
            </div>

        </HomeLayout>

    )
}

export default CheckOut;