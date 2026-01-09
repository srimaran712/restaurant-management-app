import express from 'express'
import userRouter from './userRoute.js';
import menuRouter from './menuRoute.js'
import orderRouter from './orderRoute.js'


const appRoute = express.Router();

appRoute.initialize = (app) => {
   
    app.use('/users', userRouter);
    app.use('/menu', menuRouter)
    app.use('/orders',orderRouter)
   
    
}
export default appRoute;