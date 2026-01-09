//import { Sequelize } from "sequelize";

const Menu=(sequelize,DataTypes)=>{
   return sequelize.define(
    "MenuItems",
    {
        id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
      autoIncrement:true
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    description: {
      type: DataTypes.STRING,
      allowNull: true
    },

    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },

    category: {
      type: DataTypes.ENUM(
        'burger',
        'snacks',
        'fries',
        'drink',
        'dessert',
        'combo'
      ),
      allowNull: false
    },

    

    isVeg: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      //allowNull:true
    },

    isAvailable: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
    },
    {
    tableName: 'menu_items',
    timestamps: true
    }
   )
}

export default Menu