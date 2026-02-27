import { OrderItem } from "./OrderItem.js";
import { OrdersPlaced } from "./events/OrdersPlaced.js";
import crypto from "crypto";

export class Order {
    private _items : OrderItem[] = [];
    private _events : any[] = [];

    constructor(private _id : string = crypto.randomUUID()){}

    get id(){return this._id}
    get items(){return this._items}
    get events(){return this._events}

    addItem(item:OrderItem){
        this._items.push(item);
    }

    place(){
        if(this._items.length === 0){
            throw new Error("Cannot place an empty order");
        }
        this._events.push(new OrdersPlaced(this._id));
    }
}