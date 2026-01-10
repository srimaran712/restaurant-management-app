import {models} from '../db/database.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()
const user=models.users


export const loginManager=async(email,password)=>{
  try{
    //check the user is really a manager
 const checkUser= await user.findOne({where:{email:email,role:'manager',is_active:true}})
  if(!checkUser){
    throw Error('sorry! you dont have access to login this account')
  }
console.log(checkUser)
  //check the password matches
  const isValidPassword= await bcrypt.compare(password,checkUser.password)

  if(!isValidPassword){
    throw Error('Invalid credentials')
  }
  //creating a jwt token
  const token =  jwt.sign({id:checkUser.id,email:checkUser.email,role:checkUser.role},process.env.SECRET_KEY,{expiresIn:'1h'})

  return {token}
  
  }catch(err){
    throw err
  }
  

 
}

export const loginCashier=async(email,password)=>{
  try{
    //check the user is really a manager
 const checkUser= await user.findOne({where:{email:email,role:'cashier',is_active:true}})
  if(!checkUser){
    throw Error('sorry! you dont have access to login this account')
  }
console.log(checkUser)
  //check the password matches
  const isValidPassword= await bcrypt.compare(password,checkUser.password)

  if(!isValidPassword){
    throw Error('Invalid credentials')
  }
  //creating a jwt token
  const token =  jwt.sign({id:checkUser.id,email:checkUser.email,role:checkUser.role},process.env.SECRET_KEY,{expiresIn:'1h'})

  return {token}
  
  }catch(err){
    throw err
  }
  

 
}
export const loginKitchen=async(email,password)=>{
  try{
    //check the user is really a manager
 const checkUser= await user.findOne({where:{email:email,role:'kitchen_worker',is_active:true}})
  if(!checkUser){
    throw Error('sorry! you dont have access to login this account')
  }
console.log(checkUser)
  //check the password matches
  const isValidPassword= await bcrypt.compare(password,checkUser.password)

  if(!isValidPassword){
    throw Error('Invalid credentials')
  }
  //creating a jwt token
  const token =  jwt.sign({id:checkUser.id,email:checkUser.email,role:checkUser.role},process.env.SECRET_KEY,{expiresIn:'1h'})

  return {token}
  
  }catch(err){
    throw err
  }
  

 
}
export const createNewAccount=async(name,email,password,role)=>{
 try{
 //find if that worker already exist one

  const findWorker = await user.findOne({where:{user_name:name,role:role}})
  if(findWorker){
    throw new Error('the worker account is already exist')
  }
//hashing the password
const hashedPassword= await bcrypt.hash(password,10)
  const creatingAccount= await user.create({
    user_name:name,
    password:hashedPassword,
    email:email,
    is_active:true,
    role:role
  })

  return {
    message:'account created successfully'
  }
 }catch(err){
   throw err
 }
}