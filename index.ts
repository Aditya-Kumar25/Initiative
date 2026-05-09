import express from "express";
import { landingrouter } from "./routes/landing.ts";

const app = express();

app.use(express.json())

app.use("/",landingrouter)

app.listen(3000,()=>{
    console.log("Server is running at port https://127.0.0.1:3000")
})