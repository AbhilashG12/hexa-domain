import { type OrderRepositoryPort } from "../../domain/ports/OrderRepositoryPort.js";
import { Order } from "../../domain/orders/Order.js";
import { OrderItem } from "../../domain/orders/OrderItem.js";
import { Price } from "../../domain/orders/Price.js";
import { Quantity } from "../../domain/orders/Quantity.js";

export class PlaceOrderUseCase {
  constructor(private readonly orderRepo: OrderRepositoryPort) {}

  async execute(data: {
    items: { productId: string; price: number; qty: number }[];
  }) {

    const order = new Order();

    for (const item of data.items) {
      order.addItem(
        new OrderItem(
          item.productId,
          new Price(item.price),
          new Quantity(item.qty)
        )
      );
    }

    order.place(); // emits OrderPlaced event

    await this.orderRepo.save(order);

    return { orderId: order.id };
  }
}
