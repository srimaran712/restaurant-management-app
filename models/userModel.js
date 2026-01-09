


const Users= (sequelize,DataTypes) => {
    return sequelize.define(
      'Users',
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          allowNull: false,
          defaultValue: DataTypes.UUIDV4,
         
        },
        
         user_name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        
        email: {
          type: DataTypes.STRING,
          allowNull:true,
          unique: true,
        },
        password: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        role: {
          type: DataTypes.ENUM('manager','cashier','kitchen_worker'),
          allowNull: false,
          
        },
        
        is_active:{
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        },
       
        
        
         

      },
      {
        tableName: 'users',
        schema: 'public',
        timestamps: true,
      }
    );
  }



  export default Users;