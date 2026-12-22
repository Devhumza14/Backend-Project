// import mongoose from "mongoose";

// const connectDB = async () => {
//     try {
//         const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`);
//         console.log(`\n MONGODB is connected !!! HOSTNAME:${connectionInstance.connection.host}`);
//     } catch (error) {
//         console.error(`MONGODB has connection error `, error);
//         process.exit(1);
//     }
// };

// export default connectDB;




import mongoose  from "mongoose";

const connectDB = async function (){
   try {

         const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`);
         console.log(`HOSTNAME IS ${connectionInstance.connection.host}`)


      
   } catch (error) {
      console.error("MongoDB Error is ", error)
      process.exit(1)
   }

}

export default connectDB
