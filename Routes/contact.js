const express = require('express')
const routers = express.Router()
const Contact=require('../models/Contact')
routers.post('/add-contact', async(req, res) => {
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
        const newContact=new Contact({
            fullname:req.body.fullname,
            email:req.body.email,
            phone:req.body.phone,
            gender:req.body.gender,
            address:req.body.address
        })
        const result=await (await newContact.save())
       res.status(200).json({
        newContact:result
       })
    }
    catch(err){
        res.status(500).json({
            error:err
        })

    } 

    
})
routers.get('/all-contact',async(req,res)=>{
    try{
        const data=await Contact.find().select('id, fullname')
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
routers.get('/findById/:id',async(req,res)=>{
    try{
        const dataStore= await Contact.findById(req.params.id)
        console.log(dataStore)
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
routers.get('/byGender/:gender',async(req,res)=>{
    try{
        const data =await Contact.find({gender:req.params.gender})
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