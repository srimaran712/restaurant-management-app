import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()


export const kitchenWorkerMiddleware=(req,res,next)=>{
    try{

    const authHeader= req.headers.authorization
    console.log('auth header;',authHeader)
    if(!authHeader){
        res.status(401).json({message:'authorixation header missing'})
    }
    const token= authHeader.split(' ')[1]
    if(!token){
        res.status(401).json({message:'token missing'})
    }
    //check the token is valid
    const decoded= jwt.verify(token,process.env.SECRET_KEY)
    console.log('decoded token:',decoded)
    req.user= decoded

    //check the user is present in db
     if(req.user.role !== 'kitchen_worker'){
        return res.status(403).json({message:'forbidden: restaurant manager access only'})
    }
 //   res.status(200).json({message:'auth middleware working'})
    next()

}catch(err){
    console.log('failed in auth middleware',err.message)
    res.status(500).json({message:'Internal server error'})
}
}