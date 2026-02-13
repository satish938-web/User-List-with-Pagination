import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors'

import userRoutes from './routes/userRoutes.js'

const app = express();

app.use(cors({
    origin:"http://localhost:5173",
    Credential:true
}));
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/paginationDB")
.then(()=>console.log("DB Connected"));

app.use("/api/users",userRoutes);

app.listen(5000,()=>{
    console.log("server runing on 5000");
})

