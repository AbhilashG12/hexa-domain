import { PrismaClient } from "@prisma/client/extension";
import { PlaceOrderUseCase } from "../application/order/PlaceOrderUseCase.js";
import { PrimsaOrderRepositoryAdapter } from "../infrastructure/prisma/PrismaOrderRepositoryAdapter.js";
import { OrderController } from "../infrastructure/controllers/OrderController.js";

export function buildContainer(){
    const prisma = new PrismaClient();
    const orderRepo = new PrimsaOrderRepositoryAdapter(prisma);
    const placedOder = new PlaceOrderUseCase(orderRepo)
    const orderController = new OrderController(placedOder);

    return {orderController};
}