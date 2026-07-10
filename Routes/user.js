const express = require('express')
const router=express.Router()
const User=require('../models/user')
const bcrypt=require('bcrypt')
const jwt=require("jsonwebtoken")


router.post("/singUp",async(req,res)=>{
    try{
        const data =await User.find({email:req.body.email }) 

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

router.post("/login",async(req,res)=>{
    try{ 

        const user=await User.find({email:req.body.email})
        console.log(user)
        if(user.length==0){
           return res.status(200).json({
                msg:'first up all you create account'
            })
        }
        
        const correctPassword=await bcrypt.compare(req.body.password,user[0].password)
        if(!correctPassword){
           return res.status(500).json({
                msg:"valid password"
            })

        }
        const token=await jwt.sign({
            _id:user[0].id,
            fullname:user[0].fullname,
            phone:user[0].phone,
            gender:user[0].gender

        },'DipSingh',{expiresIn:"7d"})
        res.status(200).json({
            id:user[0].id,
            fullname:user[0].fullname,
            phone:user[0].phone,
            gender:user[0].gender,
            token:token
        })
            
    
    }

    catch(err){
        console.log(err)
        res.status(200).json({
            error:err
        })

    }
   

})
module.exports=router