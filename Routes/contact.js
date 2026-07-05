const express=require('express')
const routers=express.Router()
routers.get('/add-contact',(req,res)=>{
    res.status(200).json({
        msg:'add-contact'
    })
})
module.exports=routers