import { createOrder } from "../service/orderService.js";

export class OrderController{

    createOrder= async(req,res)=>{
        try{

            const { items, paymentMethod } = req.body;
  const userId = req.user.id;

  if (!items || !items.length) {
    return res.status(400).json({ message: 'Order items required' });
  }

  const creatingOrder= await createOrder(items,paymentMethod)

  res.status(201).json({
    message: 'Order created successfully',
    orderId: creatingOrder.orders
  });

        }catch(err){
            res.status(500).json({message:'failed to create order',err:err.message})
        }
    }
}