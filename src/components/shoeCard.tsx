
import type { ShoeType } from "../types/shoeType";
import Quantitybuttons from "./quantityItem";

const ShoeCard: React.FC<ShoeType> = (props) => {   
   

    return(
        <div key={props.id} className="w-full  flex flex-col justify-between">
            <div className="">
                
            <img
            className="w-full rounded-[19px] " 
            src="https://tse1.mm.bing.net/th/id/OIP.RAZipCZB92X3r6lFA4QGcAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="zapato" />
           
           <div className="flex flex-col gap-1 mt-3">

            <p className="font-semibold">{props.title}</p>
            <p>{props.subTitle}</p>
            <p className="font-semibold">${props.price}</p>
            </div>

            </div>
            <Quantitybuttons 
              
                shoe={props}
                variant="button"
            />

           
        </div>
    )
}

export default ShoeCard;