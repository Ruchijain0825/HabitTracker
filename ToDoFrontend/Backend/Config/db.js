 import mongoose from"mongoose";

  const connectDb= async()=>
    
    {
        try
        {

        const conn = await mongoose.connect(process.env.MONGO_URL)
        console.log(`server is connected to teh mongodb ${mongoose.connection.host}`);
    }catch(error)
    {
        console.log(`mongodb error ${error}`)
    }
}
 

 export default connectDb;