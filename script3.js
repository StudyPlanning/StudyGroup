const orders = [
  {
    orderId: "ORD-9041",
    createdAt: "2026-12-01T08:30:00Z",
    status: "delivered",
    customer: { id: 401, name: "Marcus Chen", tier: "silver", address: { city: "Portland", postalCode: "97201" } },
    items: [
      { sku: "MN-02", name: "27-inch 4K Monitor", price: 349.0, qty: 1 },
      { sku: "CB-12", name: "USB-C Cable", price: 14.0, qty: 2 }
    ],
    discount: null,
    shipping: { carrier: "UPS", cost: 15.0 }
  },
  {
    orderId: "ORD-9042",
    createdAt: "2026-12-01T10:15:00Z",
    status: "shipped",
    customer: { id: 408, name: "Elena Vance", tier: "gold", address: { city: "Seattle", postalCode: "98101" } },
    items: [
      { sku: "KB-01", name: "Mechanical Keyboard", price: 129.99, qty: 1 },
      { sku: "MS-04", name: "Wireless Mouse", price: 59.5, qty: 2 },
      { sku: "CB-12", name: "USB-C Cable", price: 14.0, qty: 0 }
    ],
    discount: { code: "GOLD10", percent: 10 },
    shipping: { carrier: "FedEx", cost: 0 }
  },
  {
    orderId: "ORD-9043",
    createdAt: "2026-12-02T14:20:00Z",
    status: "pending",
    customer: { id: 412, name: "Priya Nair", tier: "standard", address: { city: "Austin", postalCode: "78701" } },
    items: [
      { sku: "HD-09", name: "Noise-Canceling Headphones", price: 249.0, qty: 1 }
    ],
    discount: { code: "WELCOME5", percent: 5 },
    shipping: null
  },
  {
    orderId: "ORD-9044",
    createdAt: "2026-12-02T16:45:00Z",
    status: "cancelled",
    customer: { id: 408, name: "Elena Vance", tier: "gold", address: { city: "Seattle", postalCode: "98101" } },
    items: [
      { sku: "WC-03", name: "1080p Webcam", price: 79.99, qty: 1 }
    ],
    discount: null,
    shipping: null
  },
  {
    orderId: "ORD-9045",
    createdAt: "2026-12-03T09:10:00Z",
    status: "delivered",
    customer: { id: 419, name: "Liam O'Connor", tier: "platinum", address: { city: "Boston", postalCode: "02108" } },
    items: [
      { sku: "LT-01", name: "Laptop Stand", price: 45.0, qty: 2 },
      { sku: "KB-01", name: "Mechanical Keyboard", price: 129.99, qty: 1 },
      { sku: "DK-07", name: "Thunderbolt Dock", price: 199.0, qty: 1 }
    ],
    discount: { code: "PLAT20", percent: 20 },
    shipping: { carrier: "DHL", cost: 0 }
  },
  {
    orderId: "ORD-9046",
    createdAt: "2026-12-03T11:50:00Z",
    status: "shipped",
    customer: { id: 423, name: "Sofia Alvarez", tier: "silver", address: { city: "Denver", postalCode: "80202" } },
    items: [
      { sku: "MS-04", name: "Wireless Mouse", price: 59.5, qty: 1 },
      { sku: "MP-01", name: "Desk Mat", price: 24.0, qty: 1 }
    ],
    discount: null,
    shipping: { carrier: "USPS", cost: 8.5 }
  },
  {
    orderId: "ORD-9047",
    createdAt: "2026-12-03T18:05:00Z",
    status: "pending",
    customer: { id: 427, name: "Noah Kim", tier: "standard", address: { city: "Chicago", postalCode: "60601" } },
    items: [],
    discount: null,
    shipping: null
  },
  {
    orderId: "ORD-9048",
    createdAt: "2026-12-04T07:40:00Z",
    status: "delivered",
    customer: { id: 401, name: "Marcus Chen", tier: "silver", address: { city: "Portland", postalCode: "97201" } },
    items: [
      { sku: "MC-05", name: "USB Condenser Mic", price: 119.0, qty: 1 },
      { sku: "CB-12", name: "USB-C Cable", price: 14.0, qty: 3 }
    ],
    discount: { code: "SILV10", percent: 10 },
    shipping: { carrier: "UPS", cost: 12.0 }
  },
  {
    orderId: "ORD-9049",
    createdAt: "2026-12-04T12:25:00Z",
    status: "shipped",
    customer: { id: 431, name: "Hannah Brooks", tier: "gold", address: { city: "Seattle", postalCode: "98109" } },
    items: [
      { sku: "MN-02", name: "27-inch 4K Monitor", price: 349.0, qty: 2 }
    ],
    discount: { code: "GOLD10", percent: 10 },
    shipping: { carrier: "FedEx", cost: 0 }
  },
  {
    orderId: "ORD-9050",
    createdAt: "2026-12-04T15:00:00Z",
    status: "pending",
    customer: { id: 435, name: "David Park", tier: "platinum", address: { city: "San Jose", postalCode: "95112" } },
    items: [
      { sku: "DK-07", name: "Thunderbolt Dock", price: 199.0, qty: 1 },
      { sku: "WC-03", name: "1080p Webcam", price: 79.99, qty: 1 },
      { sku: "MP-01", name: "Desk Mat", price: 24.0, qty: 2 }
    ],
    discount: { code: "PLAT20", percent: 20 },
    shipping: null
  }
];

//##############################################################################################################
//##############################################################################################################
//##############################################################################################################
//##############################################################################################################


// 1. Find all orders for a specific customer (id === 408)
const customerOrders = [];

for (let i = 0; i < orders.length; i++) {
  if (orders[i].customer && orders[i].customer.id === 408) {
    customerOrders.push(orders[i]);
  }
}
console.log("Customer 408 orders:", customerOrders.map(A => A.orderId));






//##############################################################################################################
//##############################################################################################################
//##############################################################################################################
//##############################################################################################################

// 2. Calculate total revenue across non-cancelled orders (with discount + shipping)
let totalRevenue = 0;
for (let i = 0; i < orders.length; i++) {
  const order = orders[i];
  if (order.status === "cancelled") {
    continue;
  }

  let subtotal = 0;
  for (let j = 0; j < order.items.length; j++) {
    const item = order.items[j];
    if (item.qty > 0) {
      subtotal += item.price * item.qty;
    }
  }

  const discountAmount = order.discount ? subtotal * (order.discount.percent / 100) : 0;
  const shippingCost = order.shipping ? order.shipping.cost : 0;
  totalRevenue += subtotal - discountAmount + shippingCost;
}
console.log("Total revenue:", totalRevenue.toFixed(2));



//##############################################################################################################
//##############################################################################################################
//##############################################################################################################
//##############################################################################################################

// 3. Find every order containing SKU "KB-01"
const ordersWithKb01 = [];
for (let i = 0; i < orders.length; i++) {
  for (let j = 0; j < orders[i].items.length; j++) {
    if (orders[i].items[j].sku === "KB-01") {
      ordersWithKb01.push(orders[i].orderId);
      break; // Avoid duplicate order IDs if KB-01 ever appeared twice
    }
  }
}
console.log("Orders with KB-01:", ordersWithKb01);


//##############################################################################################################
//##############################################################################################################
//##############################################################################################################
//##############################################################################################################
// 4. Group order IDs by status
const ordersByStatus = {};
for (let i = 0; i < orders.length; i++) {
  const status = orders[i].status;
  if (!ordersByStatus[status]) {
    ordersByStatus[status] = [];
  }
  ordersByStatus[status].push(orders[i].orderId);
}
console.log("Orders by status:", ordersByStatus);


//##############################################################################################################
//##############################################################################################################
//##############################################################################################################
//##############################################################################################################

//Question 1.1
//Write a function that accepts a single order object and returns a string formatted as:
//Order <orderId> placed by <customer.name> in <customer.address.city></customer.address.city>


console.log("yo chai naya ho");

order ={
    orderId: "ORD-9041",
    createdAt: "2026-12-01T08:30:00Z",
    status: "delivered",
    customer: { id: 401, name: "Marcus Chen", tier: "silver", address: { city: "Portland", postalCode: "97201" } },
    items: [
      { sku: "MN-02", name: "27-inch 4K Monitor", price: 349.0, qty: 1 },
      { sku: "CB-12", name: "USB-C Cable", price: 14.0, qty: 2 }
    ],
    discount: null,
    shipping: { carrier: "UPS", cost: 15.0 }
  }


console.log(`Order ${order.orderId} placed by ${order.customer.name} in ${order.customer.address.city}` );

console.log(order.items[0].name);
console.log(order.items[1].name);





console.log(`Order ${orders[0].orderId} placed by ${orders[0].customer.name} in ${orders[0].customer.address.city}` );
console.log(`Order ${orders[1].orderId} placed by ${orders[1].customer.name} in ${orders[1].customer.address.city}` );


console.log(order.items[0].name);
console.log(order.items[1].name);