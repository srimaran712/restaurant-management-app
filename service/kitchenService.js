import { models } from "../db/database.js";

const orders= models.order
const orderItems= models.orderItem
const menuItem= models.menuItems

export const getOrders=async()=>{
    const order = await orders.findAll({
  where: {
    paymentStatus: 'PAID',
    status: ['PENDING', 'PREPARING']
  },
  include: [
    {
      model: orderItems,
      as: 'items',
      include: [
        {
          model: menuItem,
          as: 'menuItem',
          attributes: ['name', 'isVeg']
        }
      ]
    }
  ],
  order: [['createdAt', 'ASC']]
});

return order
}