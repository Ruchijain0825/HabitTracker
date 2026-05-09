import express  from "express";
import dotenv, { config } from "dotenv"
import cors from "cors";
import connectDb from "./Config/db.js"
import userRoute from "./Routes/authroute.js"
import listroutes from './Routes/ListRoute.js'
dotenv.config();
connectDb();
const app = express();
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/",(req,res)=>
{
    res.send("express server is running fine")
})
app.use("/api/v1/user",userRoute);
app.use("/api/v1/itemlist",listroutes);
const PORT = 8080;
app.listen(PORT,()=>
{
    console.log(`node is runnnig on port ${PORT}`)
});
