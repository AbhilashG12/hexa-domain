import { Order } from "../orders/Order.js";

export interface OrderRepositoryPort{
    save(order:Order):Promise<void>;
    findById(id:string):Promise<Order|null>;
}