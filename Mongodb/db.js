import mongoose from "mongoose";
//import Dotenv from "dotenv";
Dotenv.config();

const URL = process.env.URL;
const Connection = async () => {
  try {
    await mongoose.connect(URL);
    console.log("connected successfully mongodb");
  } catch (err) {
    console.log("error while connect database" + err);
  }
};
export default Connection;
