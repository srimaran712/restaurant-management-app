
import { loginManager,createNewAccount,loginKitchen,loginCashier } from "../service/userService.js"


export class UserController{
// login for manager 

 managerLogin=async(req,res)=>{

    try{
  const {email,password}=req.body

  if(!email || !password){
   return res.status(400).json({message:'enter the input data , bad request'})
  }

  const manager= await loginManager(email,password)
  res.status(200).json({message:'Hello Manager login successfully',authToken:manager.token})
    }catch(err){
        res.status(500).json({message:'unable to login into your account server error',err:err.message})
    }
  

 
}

createNewAccountForWorker= async(req,res)=>{
  try{
 const {name,email,password,role}= req.body

  if(!name || !email ||!password ||!role){
    return res.status(400).json({message:'enter all the details'})
  }

  const creatingAnAccount= await createNewAccount(name,email,password,role)

  res.status(200).json({message:creatingAnAccount.message})
  }catch(err){
     res.status(500).json({message:'Failed create new account server error',err:err.message})
  }
 
}

cashierLogin=async(req,res)=>{

    try{
  const {email,password}=req.body

  if(!email || !password){
   return res.status(400).json({message:'enter the input data , bad request'})
  }

  const cashier= await loginCashier(email,password)
  res.status(200).json({message:'Hello Cashier login successfully',authToken:cashier.token})
    }catch(err){
        res.status(500).json({message:'unable to login into your account server error',err:err.message})
    }
  

 
}

kitchenLogin=async(req,res)=>{

    try{
  const {email,password}=req.body

  if(!email || !password){
   return res.status(400).json({message:'enter the input data , bad request'})
  }

  const kitchenWorker= await loginKitchen(email,password)
  res.status(200).json({message:'Hello Kitchen worker login successfully',authToken:kitchenWorker.token})
    }catch(err){
        res.status(500).json({message:'unable to login into your account server error',err:err.message})
    }
  

 
}

}