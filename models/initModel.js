import { DataTypes } from "sequelize";

import Users from "./userModel.js";
import Menu from './foodMenuModel.js'
import Order from "./orderModel.js";
import OrderItem from "./orderItemsModel.js";


 const initModels=(sequelize)=>{
    const users= Users(sequelize,DataTypes)
    const menuItems= Menu(sequelize,DataTypes)
    const order= Order(sequelize,DataTypes)
    const orderItem=OrderItem(sequelize,DataTypes)



    //adding relationship to the models

    order.hasMany(orderItem, {
    foreignKey: 'orderId',
    as: 'items',
    onDelete: 'CASCADE'
  });

  orderItem.belongsTo(order, {
    foreignKey: 'orderId',
    as: 'order'
  });

  // MenuItem → OrderItems
  menuItems.hasMany(orderItem, {
    foreignKey: 'menuItemId'
  });

  orderItem.belongsTo(menuItems, {
    foreignKey: 'menuItemId',
    as: 'menuItem'
  });
  return {
    users,
    menuItems,
    order,
    orderItem
}
}

export default initModels
