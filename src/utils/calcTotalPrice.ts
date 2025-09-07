import { CartProducts } from "../redux/cart/types";


export const calcTotalPrice = (items: CartProducts[]) => {
    return items.reduce((sum, obj) => {
        return obj.price * obj.count + sum;
      }, 0);
}