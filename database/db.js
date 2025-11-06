import mongoose from "mongoose"

const connectDB = async () =>{
    try {
        await mongoose.connect(`${process.env.MONGO_URI}/nodeapp`)
        console.log("Mongodb connected Sucessfully");
        
    } catch (error) {
        console.log("Mongodb connection error", error);
        
    }
}

export default connectDB;