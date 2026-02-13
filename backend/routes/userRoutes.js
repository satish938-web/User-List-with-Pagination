import { Router } from "express";
import User from "../model/User.js";

const router=Router();

router.get("/", async(req,res)=>{

    const page = Number(req.query.page)||1;
    const limit = Number(req.query.limit)||10;

    try {
        const totalUser = await User.countDocuments();
        const users = await User.find()
        .skip((page-1)*limit)
        .limit(limit);
        res.json({
            users,
            totalUser:Math.ceil(totalUser/limit),
            currentpage:page
        })
    } catch (error) {
      res.status(500).json({
        message:error.message
      })  
    }
})

export default router