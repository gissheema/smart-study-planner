import mongoose from "mongoose";
//Specify DNS servers to avoid DNS resolution issues in certain environments  
// -- MongoDB Atlas requires DNS resolution to connect to the cluster. If your environment has DNS resolution issues, you can specify DNS servers to use for resolving the MongoDB Atlas cluster hostname.
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);


const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error("Database Connection Error:", error.message);
    process.exit(1);
  }
};

export default connectDB;