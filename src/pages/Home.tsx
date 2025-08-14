import { useSelector } from "react-redux";
import ShoesList from "../components/shoeslist";
import type { RootState } from "../store";

import shoeLogo from "../assets/heroshoe4.png"
import { Button } from "../components/ui/button";
import { MoveRight } from "lucide-react";
import HomeLayout from "../layouts/homeLayout";

const Home = () => {
    const shoes = useSelector((state: RootState) => state.shoes.cart ); 
    return(
        <HomeLayout>

            <div className="bg-[#EAEEEF] w-full flex justify-between py-16 px-16 rounded-[64px]">
                <div className="flex flex-col justify-between">
                    <h2 className="text-[#EC5E2A] text-5xl font-semibold">25% OFF</h2>
                    <h1 className="text-6xl font-semibold">Summer Sale</h1>
                    <h3 className="text-[#67696E] text-[20px]" >Discover our summer styles with discount</h3>
                    <Button className="w-72 h-16 text-lg"  >Shop Now <MoveRight /> </Button>
                </div>  
                <div>
                    <img src={shoeLogo} alt="" />
                </div>

            </div>
            <div className="mt-16">

            <h1 className="text-4xl font-semibold">Explore our latest drops</h1>
            <ShoesList/>
            </div>
            
        
            </HomeLayout>
    )

}

export default Home;