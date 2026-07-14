require('dotenv').config();
const express = require('express')
const routers = express.Router()
const Contact=require('../models/Contact')
const checkAuth=require('../middleware/CheckAuth')
const jwt=require('jsonwebtoken')
const cloudinary=require('cloudinary').v2
 
cloudinary.config({
    cloud_name:process.env.CLOUD_NAME,
    api_key:process.env.API_KEY,
    api_secret:process.env.API_SECRET

})
routers.post('/add-contact',checkAuth, async(req, res) => {
    // console.log(req.files.image)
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
       const file=req.files.image;
       const imageUpload= await cloudinary.uploader.upload(file.tempFilePath)
       console.log(imageUpload)

        const newContact=new Contact({
            fullname:req.body.fullname,
            email:req.body.email,
            phone:req.body.phone,
            gender:req.body.gender,
            address:req.body.address,
            userId:user._id,
            imageUrl:imageUpload.secure_url,
            imageId:imageUpload.public_id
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
        // console.log(user._id)
        console.log(req.query.page, req.query.limit)
        const page =parseInt(req.query.page);
        const limit =parseInt(req.query.limit)
        const skip=(page-1)*limit

        const data =await Contact.find({userId: user._id}).populate('userId',"fullname phone gmail")
        .select("_id fullname  phone gender userId imageUrl imageId")
    
        .skip(skip).limit(limit)
        console.log(data)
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
            // console.log("hello")
            await cloudinary.uploader.destroy(data.imageId)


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

// update data
routers.put("/:id",checkAuth,async(req,res)=>{
    try{
        const data = await Contact.findById(req.params.id)
        console.log(data)
    const token=req.headers.authorization.split(' ')[1]
    const user=await jwt.verify(token,"DipSingh")
    if(user._id!==data.userId){
        return res.status(500).json({
            msg:"id invalid"
        })
    }
    const updateData={
          
          fullname:req.body.fullname,
            email:req.body.email,
            phone:req.body.phone,
            gender:req.body.gender,
            address:req.body.address,
            userId:data.userId



    }
    console.log(data.userId)
    if(req.files){
       await cloudinary.uploader.destroy(data.imageId) 
       const file=req.files.image;
       const result=await cloudinary.uploader.upload(file.tempFilePath)
       updateData.imageUrl=result.secure_url,
       updateData.imageId=result.public_id
       console.log(result)

    

    }
    else{
        updateData.imageUrl=data.imageUrl  
        updateData.imageId=data.imageId 

    }
    const result= await Contact.findByIdAndUpdate(req.params.id,updateData)
    res.status(200).json({
        updateData:result
    })


    }
    catch(err){
        console.log(err)
        res.status(500).json({
            error:err
        })

    }


})
routers.get('/:count',checkAuth,async(req,res)=>{
    try{
        const token= req.headers.authorization.split(" ")[1];
    const user= await jwt.verify(token, "DipSingh");
    const result= await Contact.countDocuments({userId:user._id})
    res.status(200).json({
        count:result
    })

    }
    catch(err){
        console.log(err)
        res.status(500).json({

       msg:"invalid message"})
    }


})


module.exports = routers