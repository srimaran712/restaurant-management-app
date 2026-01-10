import { addMenuItems,removeFromStock } from "../service/menuService.js"

export class MenuController{

    addMenu=async(req,res)=>{
        try{
         const {name,description,price,category,isVeg}=req.body
         if(!name || !description || !price || !category){
            return res.status(400).json({message:'please enter all the details'})
         }
   
         const createMenu= await addMenuItems(name,description,price,category,isVeg)
        res.status(201).json({message:createMenu.message, menu:createMenu.menu})
        }catch(err){
            res.status(500).json({message:'Failed to add menu, something went wrong',err:err.message})
        }
    }

      removeFromStock=async(req,res)=>{
       try{
        const {menuId}=req.body
        if(!menuId){
            return res.status(400).json({message:'id is missing'})
        }

        const updateStock = await removeFromStock(menuId)
        res.status(200).json({message:updateStock.message})
        }catch(err){
        res.status(500).json({message:'failed to update the stock',err:err.message})
        }
    }

     viewMenuItems=async(req,res)=>{
       try{
        const {userId}=req.headers
        if(!userId){
            return res.status(400).json({message:'id is missing'})
        }

        const menu = await viewItems()
        res.status(200).json({message:updateStock.message,items:menu.items? menu.items:[]})
        }catch(err){
        res.status(500).json({message:'failed to update the stock',err:err.message})
        }
    }
}