import type { CartItem } from "../types/shoeType";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

import Quantitybuttons from "./quantityItem";

const CartElement: React.FC<CartItem> = (props) => {
  return (
   <Card
  key={props.shoe.id}
  className="max-w-96 flex flex-row px-3"
>
  {/* Imagen a la izquierda */}
  <div className="w-1/2"> 
    <img
      src="https://tse1.mm.bing.net/th/id/OIP.RAZipCZB92X3r6lFA4QGcAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
      alt={props.shoe.title}
      className=" object-cover"
    />
  </div>

  {/* Contenido a la derecha */}
  <div className="w-2/3 flex flex-col">
    <CardHeader className="pb-2 p-0">
      <CardTitle>{props.shoe.title}</CardTitle>
      <CardDescription>{props.shoe.subTitle}</CardDescription>
      <CardDescription>Cantidad: {props.quantity}</CardDescription>
    </CardHeader>

    <CardFooter className="mt-auto">
      <Quantitybuttons shoe={props.shoe} variant="normal" />
    </CardFooter>
  </div>
</Card>

  );
};

export default CartElement;
