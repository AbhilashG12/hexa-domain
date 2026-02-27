export class OrderPolicy {
  static minimumItems(order:any): boolean {
    return order.items.length > 0;
  }
}