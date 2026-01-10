import express from 'express'
import { OrderController } from '../controllers/orderController.js'
import { cashierMiddleware } from '../middleware/cashierMiddleware.js'
import { kitchenWorkerMiddleware } from '../middleware/kitchenWorkerMiddleware.js'
import { managerMiddleware } from '../middleware/managerMiddleware.js'

//creating a router
const orderRouter= express.Router()

const orderController= new OrderController

//creating order route

orderRouter.post('/v1/create-order',cashierMiddleware,(req,res)=>{
    orderController.createOrder(req,res)
})

orderRouter.patch('/v1/:id/status',kitchenWorkerMiddleware,(req,res)=>{
    orderController.updateOrderStatus(req,res)
})

orderRouter.get('/v1/get-orders',managerMiddleware,(req,res)=>{
    orderController.getOrderHistory(req,res)
})
export default orderRouter
