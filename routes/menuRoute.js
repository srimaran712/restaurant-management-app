import { MenuController } from "../controllers/menuController.js";
import { managerMiddleware } from "../middleware/managerMiddleware.js";
import { cashierMiddleware } from "../middleware/cashierMiddleware.js";
import express from 'express'

//creating a route access with express
const menuRouter= express.Router()

//initializing the class
const menuController= new MenuController

//added the middleware guard here only manager can access to create the menu items

menuRouter.post('/v1/add-menu-item',managerMiddleware,(req,res)=>{
    menuController.addMenu(req,res)
})

menuRouter.post('/v1/remove-from-stock',managerMiddleware,(req,res)=>{
    menuController.removeFromStock(req,res)
})

menuRouter.get('/v1/get-menu-items',cashierMiddleware,(req,res)=>{
    menuController.viewMenuItems(req,res)
})

export default menuRouter