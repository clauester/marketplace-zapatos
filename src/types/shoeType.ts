

export interface ShoeType {
    id: number,
    title: string,
    subTitle: string,
    description: string,
    size: number,
    price: number
}

export interface CartItem {
    shoe: ShoeType,
    quantity: number
}

export interface Cart{
    items: CartItem[],
    subtotal: number,
    
}

export interface CartTotal {
    cart: Cart,
    shippingDelivery: number,
    tax: number,
    discount: number,
    totalAmount: number
}