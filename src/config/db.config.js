import { connect } from "mongoose";
import { DB_NAME } from "../constants.js";

async function connectDB() {
   try {
      return await connect(`${process.env.MONGO_URI}/${DB_NAME}`);
   } catch (error) {
      throw error;
   }
}

export default connectDB;
