const express=require("express");
const cors=require("cors");
const dotenv=require("dotenv");
const connectDb=require("./config/db")
dotenv.config();
connectDb();
const app=express()
app.use(cors())
app.use(express.json());
app.use("/api/saveTodo", require("./routes/todoRoutes"));
app.listen(5000,()=>{
    console.log("server running on port 5000")
})