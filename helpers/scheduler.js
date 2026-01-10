import cron from 'node-cron';
import axios from 'axios'

cron.schedule('*/2 * * * *', async() => {
  const res=await  axios.get('/health')
  console.log(res.data)
});