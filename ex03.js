const orders = [
  {
    orderId: 101,
    customer: "John",
    items: [{ name: "Laptop", price: 1000, quantity: 1 }],
  },
  {
    orderId: 102,
    customer: "Alice",
    items: [
      { name: "Phone", price: 500, quantity: 2 },
      { name: "Charger", price: 50, quantity: 3 },
    ],
  },
  {
    orderId: 103,
    customer: "Bob",
    items: [{ name: "Headphones", price: 200, quantity: 2 }],
  },
];
//1. Tính tổng giá trị đơn hàng
function calcOrderTotal(order) {
  return order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

const ordersWithTotal = orders.map((order) => ({
  ...order,
  total: calcOrderTotal(order),
}));

console.log(ordersWithTotal);
// 2. Tìm khách hàng có đơn hàng có tổng tiền cao nhất
function findTopCustomer(orders) {
  return orders.reduce((max, current) =>
    current.total > max.total ? current : max
  );
}

const topCustomer = findTopCustomer(ordersWithTotal);
console.log(topCustomer);
// 3. Gộp danh sách tất cả sản phẩm từ các đơn hàng, nhóm theo tên và tính tổng số lượng
function mergeProducts(orders) {
  return orders.reduce((result, order) => {
    order.items.forEach((item) => {
      if (!result[item.name]) {
        result[item.name] = 0;
      }
      result[item.name] += item.quantity;
    });
    return result;
  }, {});
}

const productSummary = mergeProducts(orders);
console.log(productSummary);
