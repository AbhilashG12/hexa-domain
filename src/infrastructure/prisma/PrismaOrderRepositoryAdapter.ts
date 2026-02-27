import { PrismaClient } from "@prisma/client/extension";
import { type OrderRepositoryPort } from "../../domain/ports/OrderRepositoryPort.js";
import { Order } from "../../domain/orders/Order.js";
import { OrderItem } from "../../domain/orders/OrderItem.js";
import { Price } from "../../domain/orders/Price.js";
import { Quantity } from "../../domain/orders/Quantity.js";

export class PrimsaOrderRepositoryAdapter implements OrderRepositoryPort{
    constructor(private prisma : PrismaClient){}

     async save(order: Order): Promise<void> {
    await this.prisma.order.create({
      data: {
        id: order.id,
        items: {
          create: order.items.map(item => ({
            productId: item.productId,
            price: item.price.value,
            qty: item.quantity.value,
          })),
        },
      },
    });
  }

  async findById(id: string): Promise<Order | null> {
    const result = await this.prisma.order.findUnique({
      where: { id },
      include: { items: true },
    });

    if (!result) return null;

    const order = new Order(result.id);
    result.items.forEach((i: { productId: string; price: number; qty: number; }) => {
      order.addItem(
        new OrderItem(
          i.productId,
          new Price(i.price),
          new Quantity(i.qty)
        )
      );
    });

    return order;
  }
    
}