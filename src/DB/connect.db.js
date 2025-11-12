import mongoose from 'mongoose'


export const connectDB= async ()=>{
       try {
         const connected= await mongoose.connect(`${process.env.DB_URI}motivateMeDB`)
         console.log('Connection sucess to: ', connected.connection.name)
        
       } catch (error) {
        console.log('error connecting to db because: ', error)
        
       }
}