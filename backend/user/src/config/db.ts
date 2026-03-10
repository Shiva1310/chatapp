import mongoose from "mongoose";


const connectDb=async()=>{
    const url=process.env.MONGO_URI

    if(!url){
        throw new Error("url is not defined");
    }

    try{
        await mongoose.connect(url,{
            dbName:"chatmicroservicesapp"
        })
        console.log("mongodb connected")
    }
    catch(error){
        console.error("mongodb connection errror",error)
    }

}

export default connectDb;