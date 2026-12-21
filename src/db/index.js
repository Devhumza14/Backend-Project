import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`);
        console.log(`\n MONGODB is connected !!! HOSTNAME:${connectionInstance.connection.host}`);
    } catch (error) {
        console.error(`MONGODB has connection error `, error);
        process.exit(1);
    }
};

export default connectDB;
