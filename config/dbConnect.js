import mongoose from "mongoose";

const dbConnect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(`Connected to ${mongoose.connection.host}`);
  } catch (error) {
    console.log(`Error Connection to database `, error);
  }
};

export default dbConnect;
