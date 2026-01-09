import express from 'express'
import { OrderController } from '../controllers/orderController.js'
import { cashierMiddleware } from '../middleware/cashierMiddleware.js'

//creating a router
const orderRouter= express.Router()

const orderController= new OrderController

//creating order route

orderRouter.post('/v1/create-order',cashierMiddleware,(req,res)=>{
    orderController.createOrder(req,res)
})


export default orderRouter
