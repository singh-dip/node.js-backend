const express = require('express')
const router=express.Router()
const User=require('../models/user')
const bcrypt=require('bcrypt')


router.post("/singUp",async(req,res)=>{
    try{
        const data =await User.findOne({email:req.body.email }) 

        // console.log(req.body)
        if(data.length>0){
             return res.status(500).json({
                msg:'email already exist....'
            })}
            
            
            const hash=await bcrypt.hash(req.body.password,10)
            const newUser=new User({
                fullname:req.body.fullname,
                email:req.body.email,
                phone:req.body.phone,
                gender:req.body.gender,
                password:hash

            })
            const result=await newUser.save()
            // console.log(result)
            res.status(200).json({
                // newUser:result
                msg:'created account'
            })
        


    }
    catch(err){
        console.log(err)
        res.status(500).json({
            error:err
            
        })

    }
  

})

router.post("/login",(req,res)=>{
    res.status(200).json({msg:"login"})

})
module.exports=router