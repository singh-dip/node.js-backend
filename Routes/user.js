const express = require('express')
const router=express.Router()

router.get("/login",(req,res)=>{
    res.status(200).json("msg:Login")

})

router.get("/sing-up",(req,res)=>{
    res.status(200).json({msg:"sing-up"})

})
module.exports=router