import {models} from '../db/database.js'

const orders= models.order
const orderItems=models.orderItem
const menuItems=models.menuItems

export const createOrder=async(items,paymentMethod,userId)=>{
    let totalAmount = 0;
  const orderItemsData = [];

  for (const item of items) {
    const menuItem = await menuItems.findByPk(item.menuItemId);

    if (!menuItem || !menuItem.isAvailable) {
     throw new Error(  'Invalid menu item' );
    }

    totalAmount += Number(menuItem.price) * item.quantity;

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


export const updateStatus= async(id,orderStatus)=>{
  const findOrder= await orders.findByPk(id)

  if(!findOrder){
    throw new Error('no order found')
  }

  findOrder.status=orderStatus
  await findOrder.save()

  return {
    status:findOrder.status
  }
}

export const orderHistory=async(startDate,endDate,page,limit)=>{
    const offset = (page - 1) * limit;
  const whereCondition = {};

    if (startDate && endDate) {
      whereCondition.createdAt = {
        [Op.between]: [
          new Date(startDate),
          new Date(endDate)
        ]
      };
    }

    const { rows: orders, count: totalOrders } =
      await models.order.findAndCountAll({
        where: whereCondition,
        include: [
          {
            model: models.orderItem,
            as: 'items',
            include: [
              {
                model: models.menuItems,
                as: 'menuItem',
                attributes: ['name']
              }
            ]
          }
        ],
        limit,
        offset,
        order: [['createdAt', 'DESC']]
      });

    return{
      page,
      limit,
      totalOrders,
      totalPages: Math.ceil(totalOrders / limit),
      orders
    };
}
