import express from 'express'
import userRouter from './userRoute.js';
import menuRouter from './menuRoute.js'
import orderRouter from './orderRoute.js'
import kitchenRouter from './kitchenRoute.js';


const appRoute = express.Router();

appRoute.initialize = (app) => {
   
    app.use('/users', userRouter);
    app.use('/menu', menuRouter)
    app.use('/orders',orderRouter)
     app.use('/kitchen',kitchenRouter)
   
    
}
export default appRoute;