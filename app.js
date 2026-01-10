import express from  'express'; //should follow es6
import dotenv from 'dotenv'
import cors from 'cors'
import {models} from'./db/database.js' // Import database connection
import { seedManager } from './helpers/seedManager.js';
import './helpers/scheduler.js'
import rateLimit from 'express-rate-limit';
import appRoute from './routes/appRoute.js';




dotenv.config()


//creating an express app 

const app= express();

//need to read json data
app.use(express.json())

//app to ensure follow cors 

app.use(cors({
    origin:"*"
}))
//port 

//adding the simple rate limit for all routes
export const rateLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // I added 5 minutes
  max: 50, // I added limit each IP to 50 requests per window
  message: {
    message: 'Too many requests, please try again later'
  },
  standardHeaders: true,
  legacyHeaders: false
});

//simple error logging for all routes
export const logger= (error,req,res,next)=>{
    if(error){
        res.status(400).json({message:'something went wrong'})
    }
    console.log('request', req)
    next()
}
app.use(logger)
app.use(rateLimiter)

//health check
app.get('/health',(req,res)=>{
    res.send('200 ok')
})
//initialize the apis
appRoute.initialize(app)
//seedManager(models)
app.listen(process.env.PORT,()=>{
    console.log(`server is running on ${process.env.PORT}`)
})