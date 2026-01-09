const OrderItem = (sequelize, DataTypes) => {
  return sequelize.define(
    'OrderItem',
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4
      },

      orderId: {
        type: DataTypes.UUID,
        allowNull: false
      },

      menuItemId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },

      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
      },

      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
      }
    },
    {
      tableName: 'order_items',
      timestamps: false
    }
  );
};

export default OrderItem;
