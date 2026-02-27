import { Price } from "./Price.js";
import { Quantity } from "./Quantity.js";

export class OrderItem {
    constructor(private _productId : string, private _price:Price,private _quantity : Quantity){}

    get productId(){return this._productId};
    get price(){return this._price};
    get quantity(){return this._quantity};

    subtotal(){
        return new Price(this.price.value * this.quantity.value);
    }
}