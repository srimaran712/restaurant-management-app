import { UserController } from "../controllers/userController.js";
import { managerMiddleware } from "../middleware/managerMiddleware.js";
import express from 'express'

//creating the route with express
const userRouter= express.Router()

//initializing the class

const userController= new UserController

userRouter.post('/v1/manager-login',(req,res)=>{
    userController.managerLogin(req,res)
})

userRouter.post('/v1/cashier-login',(req,res)=>{
    userController.cashierLogin(req,res)
})

userRouter.post('/v1/kitchen-login',(req,res)=>{
    userController.kitchenLogin(req,res)
})

//manager has access to create a account for the workers
userRouter.post('/v1/add-new-worker',managerMiddleware,(req,res)=>{
      userController.createNewAccountForWorker(req,res)
})

export default userRouter