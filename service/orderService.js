import {models} from '../db/database.js'

const orders= models.order
const orderItems=models.orderItem
const menuItems=models.menuItems

export const createOrder=async(items,paymentMethod)=>{
    let totalAmount = 0;
  const orderItemsData = [];

  for (const item of items) {
    const menuItem = await menuItems.findByPk(item.menuItemId);

    if (!menuItem || !menuItem.isAvailable) {
      return res.status(400).json({ message: 'Invalid menu item' });
    }

    totalAmount += menuItem.price * item.quantity;

    orderItemsData.push({
      menuItemId: item.menuItemId,
      quantity: item.quantity,
      price: menuItem.price
    });
  }
 //check the payment status if it is cash update as paid
 const paymentStatus = paymentMethod === 'CASH' ? 'PAID' : 'PENDING';
  const order = await orders.create({
    orderNumber: `ORD-${Date.now()}`,
    totalAmount,
    paymentMethod,
    paymentStatus,
    createdBy: userId
  });

  const finalItems = orderItemsData.map(i => ({
    ...i,
    orderId: order.id
  }));

 const finalOrders= await orderItems.bulkCreate(finalItems);

 return{
    orders:order.id
 }
}

