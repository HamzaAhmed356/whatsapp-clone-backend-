import express from "express";
import Connection from "./Mongodb/db.js";
import Route from "./routes/route.js";
import bodyParser from "body-parser";
import cors from "cors";
import Dotenv from "dotenv";
Dotenv.config();
const app = express();

app.use(cors());
//
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use("/", Route);

//Mongodb connection
Connection();

const PORT = 3001 || process.env.PORT;

app.listen(PORT, () => {
  console.log(`server is running at http://localhost:${PORT}`);
});
