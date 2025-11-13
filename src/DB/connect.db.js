import mongoose from 'mongoose'


export const connectDB= async ()=>{
       try {
         const connected= await mongoose.connect(`${process.env.DB_URI}motivateMeDB`)
        
       } catch (error) {
        
       }
}