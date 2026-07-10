const express = require('express')
const routers = express.Router()
const Contact=require('../models/Contact')
const checkAuth=require('../middleware/CheckAuth')
const jwt=require('jsonwebtoken')
routers.post('/add-contact',checkAuth, async(req, res) => {
    // const newContact= new Contact({
    //     fullname:req.body.fullname,
    //     email:req.body.email,
    //     phone:req.body.phone
    // })
    // newContact.save()
    // .then( result=>{
    //     res.status(200).json({
    //         newContact:result
    //     })
    // })
    // .catch(err=>{
    //     res.status(500).json({error:err})
    // })
       
    try{
        const token = req.headers.authorization.split(" ")[1]
        const user=await jwt.verify(token,'DipSingh')
        console.log(user._id)
        const newContact=new Contact({
            fullname:req.body.fullname,
            email:req.body.email,
            phone:req.body.phone,
            gender:req.body.gender,
            address:req.body.address,
            userId:user._id
        })
        const result=await (await newContact.save())
       res.status(200).json({
        newContact:result
       })
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            error:err
        })

    } 

    
})
routers.get('/all-contact',checkAuth,async(req,res)=>{
    try{
        const token =req.headers.authorization.split(" ")[1]
        const user=await jwt.verify(token,'DipSingh')
        console.log(user._id)
       
    
        
     


        const data =await Contact.find({userId: user._id}).select("_id fullname  phone gender userId")
       
        res.status(200).json({
            contactList:data
        })
  




    }
    catch(err){
        console.log(err)
        res.status(500).json({
            error:err
        })

    }
     
})
routers.get('/findById/:id',checkAuth,async(req,res)=>{
    try{
        const token=req.headers.authorization.split(" ")[1]
        const user= await jwt.verify(token,'DipSingh')
        const dataStore= await Contact.findById(req.params.id)
        if(dataStore.userId !==user._id){
            return res.status(500).json({
                msg:"user id invalid"
            })

        }
        
    res.status(200).json({
        contact:dataStore
        
    })
    }
    catch(err){
        console.log(err)
        res.status(200).json({
            error:err
        })

    }
})
routers.get('/byGender/:gender',checkAuth,async(req,res)=>{
    try{
        const token= req.headers.authorization.split(" ")[1];
        const user= await jwt.verify(token, 'DipSingh')
        const data =await Contact.find({gender:req.params.gender, userId:user._id})
        res.status(200).json({
            contact:data
        })

    }
    catch(err){
        console.log(err)
        res.status(200).json({
            error:err
        })

    }

})

// delete api
routers.delete('/:id', async(req,res)=>{
    try{
        const token=req.headers.authorization.split(" ")[1]
        const user= await jwt.verify(token,'DipSingh')
       
        const data= await Contact.findById(req.params.id)
        console.log(data)
        // console.log("hello")

        if(user._id!==data.userId){
            return res.status(500).json({
                msg:"invalid id"

            })
        }
            console.log("hello")
        await Contact.deleteOne({_id:req.params.id})
        res.status(200).json(
            {msg:'deleted successfully'}
            
        )

    }
    catch(err){
        console.log(err)
        res.status(500).json({
            error:err
        })

    }
})
// delete by category
//  routers.delete("/byGender/:gender",async(req, res)=>{
//     try{
//         await Contact.deleteMany({gender:req.params.gender})
//         res.status(200).json({
//             message:'group data deleted'
//         })
//     }
//     catch(err){
//         console.log(err)
//         res.status(500).json({
//             error:err
//         })

//     }

//  })

module.exports = routers