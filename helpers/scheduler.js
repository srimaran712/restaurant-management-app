import cron from 'node-cron';
import axios from 'axios'

cron.schedule('*/2 * * * *', async() => {
    try{
    const res=await  axios.get('https://foodspot-s5pa.onrender.com/health')
    console.log(res.data)
    }catch(err){
 console.log(err)
    }
  
});