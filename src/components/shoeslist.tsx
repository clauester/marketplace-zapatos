
import {useState } from "react";

import ShoeCard from "./shoeCard";

import { shoeService } from "../services/shoeService";


const ShoesList = () => {
   const [shoes] = useState(shoeService.getShoes())

    return ( 

        <div >
            
            <div className="flex gap-6 my-8 min-h-96 ">

            {shoes.map((data) => (
                

                <ShoeCard
                key={data.id}
                id={data.id}
                description={data.description}
                price={data.price}
                size={data.size}
                subTitle={data.subTitle}
                title={data.title}
                />
                
            ))}
            </div>
        </div>
    )


}

export default ShoesList;