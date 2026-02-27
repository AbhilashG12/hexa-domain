import express from "express";
import { buildContainer } from "./config/container.js";

export function createApp(){
    const app = express();
    app.use(express.json());

    const {orderController} = buildContainer();

    app.post("/order",(req,res)=>{orderController.create(req,res)});

    return app
}