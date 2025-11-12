import express from 'express';
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './DB/connect.db.js';
import authRoutes from './routes/auth.routes.js'
import postroutes from './routes/post.routes.js'
dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// connect to database
connectDB()

// route for regi
app.use('/api/auth', authRoutes)
app.use('/api/post', postroutes)
app.listen(process.env.PORT, ()=>{
    return console.log('listening to port', process.env.PORT)
})