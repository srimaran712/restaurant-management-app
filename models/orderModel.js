const Order = (sequelize, DataTypes) => {
  return sequelize.define(
    'Order',
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4
      },

      orderNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },

      status: {
        type: DataTypes.ENUM(
          'PENDING',
          'PREPARING',
          'READY',
          'COMPLETED'
        ),
        defaultValue: 'PENDING'
      },

      totalAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
      },

      paymentStatus: {
        type: DataTypes.ENUM('PENDING', 'PAID', 'FAILED'),
        defaultValue: 'PENDING'
      },

      paymentMethod: {
        type: DataTypes.ENUM('CASH', 'UPI'),
        allowNull: false
      },

      createdBy: {
        type: DataTypes.UUID,
        allowNull: false
      }
    },
    {
      tableName: 'orders',
      timestamps: true
    }
  );
};

export default Order;
