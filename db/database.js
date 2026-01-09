import { Sequelize,DataTypes } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config()
import initModels from "../models/initModel.js";


const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: 5432,
  host: process.env.DB_HOST,
};

const db = new Sequelize(config.database, config.user, config.password, {
  host: config.host,
  dialect: 'postgres',
  logging: false,
  
});

db.authenticate()
  .then(() => console.log('Connection has been established successfully.'))
  .catch((error) => console.error('Unable to connect to the database:', error));


 db.sync({ force: false,alter:true})  // `force: false` means don't drop tables if they exist
  .then(() => {
   
    console.log('All models were synchronized successfully.');
  })
  .catch((error) => {
    console.error('Error syncing models:', error);
  });
 

// initialize model
const models = initModels(db);





export {Sequelize, db, models };





