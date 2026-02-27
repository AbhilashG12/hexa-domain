import { PlaceOrderUseCase } from "../../application/order/PlaceOrderUseCase.js";

export class OrderController{
    constructor(private readonly placeOrder:PlaceOrderUseCase){}
    async create(req:any,res:any){
        try{
            const res = await this.placeOrder.execute(req.body);
            res.status(201).json({res});

        }catch(e){
            res.status(400).json()
        }
    }
}