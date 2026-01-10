import express from 'express'
import { KitchenController } from '../controllers/kitchenController.js'
import { kitchenWorkerMiddleware } from '../middleware/kitchenWorkerMiddleware.js'

const kitchenRouter=express.Router()

const kitchenController = new KitchenController

//get orders to the kitchen

kitchenRouter.get('/v1/get-orders',kitchenWorkerMiddleware,(req,res)=>{
    kitchenController.displayOrders(req,res)
})


export default kitchenRouter