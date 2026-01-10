
import { getOrders } from "../service/kitchenService.js"
export class KitchenController{

    displayOrders=async(req,res)=>{
        try{
         const userId=req.headers
        if(!userId){
            return res.status(401).json({message:'not a valid user'})
        }

      const orderItems=  await getOrders()
      res.status(200).json({message:orderItems?'order items fetched':'no orders found',orderItems:orderItems ? orderItems :[]})
        }catch(err){
      res.status(500).json({message:'failed to fetch the orders',err:err.message})
        }
        
    }

   
}