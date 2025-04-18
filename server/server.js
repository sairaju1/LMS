import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './configs/mongodb.js'
import { clerkWebhooks } from './controllers/webhooks.js'

//INITALIZE EXPRESS
const app=express()

//connect to database
await connectDB()

//MIDDLEWARES
app.use(cors())


//routes
app.get('/',(req,res)=>
res.send("API WORKING"))

app.post('/clerk',express.json(),clerkWebhooks)

//PORT
const PORT=process.env.PORT || 5000

//LISTENING TO PORT
app.listen(PORT,()=>{  
    console.log(`Server is running on port ${PORT}`)
})

