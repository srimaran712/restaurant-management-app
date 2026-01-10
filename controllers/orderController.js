import { createOrder,updateStatus , orderHistory} from "../service/orderService.js";

export class OrderController{

    createOrder= async(req,res)=>{
        try{

            const { items, paymentMethod } = req.body;
  const userId = req.user.id;

  if (!items || !items.length) {
    return res.status(400).json({ message: 'Order items required' });
  }

  const creatingOrder= await createOrder(items,paymentMethod,userId)

  res.status(201).json({
    message: 'Order created successfully',
    orderId: creatingOrder.orders
  });

        }catch(err){
            res.status(500).json({message:'failed to create order',err:err.message})
        }
    }


     updateOrderStatus=async(req,res)=>{
      try{
       const orderId= req.params.id
       if(!orderId){
        return res.status(400).json({message:'order id is missing'})
       }
       const orderStatus= req.body.status
        if(!orderStatus){
        return res.status(400).json({message:'Please send the proper status'})
       }
       const order= await updateStatus(orderId,orderStatus)
      
       res.status(200).json({message:`order has updated to ${order.status}`})
       
      }catch(err){
      
        res.status(500).json({message:'failed to update status',err:err.message})
      }
    }

    //get the order history so that manager can view the orders

     getOrderHistory = async (req, res) => {
  try {
    // Role check
    if (req.user.role !== 'manager') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { startDate, endDate } = req.query;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const orders= await orderHistory(startDate,endDate,page,limit)

    res.status(200).json({totalOrders:orders.totalOrders,orders:orders.orders})

  } catch (err) {
    res.status(500).json({
      message: 'Failed to fetch order history',
      error: err.message
    });
  }
};
}

