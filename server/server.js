import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './configs/mongodb.js'
import { clerkWebhook } from './controllers/webhooks.js'

//INITAILIZE EXPRESS
const app=express()

//connect to databse
await connectDB()

//MIDDLEWARE
app.use(cors())

//Routes
app.get('/',(req,res)=>
  res.send("API Working")
)

app.post('/clerk',express.json(),clerkWebhook)

//port

const PORT=process.env.port||5000

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})