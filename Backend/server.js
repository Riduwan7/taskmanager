import express from "express"
import cors from "cors"
import connection from "./connection.js"

import authRoutes from "./Routes/authRoutes.js"
import taskRoutes from "./Routes/taskRoutes.js"

import dotenv from "dotenv"
dotenv.config()

const app = express()

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
        methods: ["GET","POST","PUT","DELETE"],
        allowedHeaders: ["content-type","Authorization"], 
    })
);

app.use(express.json({ limit:"50mb" }));
app.use("/api/auth",authRoutes)
app.use("/api/tasks",taskRoutes)

connection().then(() => {
    app.listen(process.env.PORT,() => {
        console.log(`server connected at http://localhost:${process.env.PORT}`);
    })
}).catch((error) => {
    console.error("Error while creating the server:", error);    
})
