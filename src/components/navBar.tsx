import { Handbag } from 'lucide-react';
import logo from '../assets/logonavbar.svg';
import { Button } from './ui/button';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { useNavigate } from 'react-router-dom';
import { useCartQuantity } from '../customHooks/useCartQuantity';
import CartButton from './CartButton';

const NavBar = () =>{
const cart = useSelector((state: RootState) => state.shoes.cart)
const navigate = useNavigate()
const cartQuantity = useCartQuantity(cart.items)
return(
    <div className="flex justify-between my-3 mx-40 ">
        <div className="">
            <img src={logo} alt="Logo" className='h-full w-auto'  />
        </div>
        <div>
            <CartButton data={cart}>

                <Button 
                className='rounded-lg flex'
                variant="outline" 
                onClick={() => navigate("/checkout")}
                >
                <Handbag />
                Abrir Carrito
                {cart.items.length !== 0 ?<p className=' text-xs rounded-[80px] bg-[#EC5E2A] w-4 h-4 text-white' >{cartQuantity}</p>: null }
                
                </Button>
                
            </CartButton>
        </div>  
    </div>
)

}

export default NavBar;