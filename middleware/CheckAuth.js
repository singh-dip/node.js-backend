const jwt=require('jsonwebtoken')
module.exports= async(req,res,next)=>{
    try{
        //  before the add-contact it verify the token it add same user or not if add
        // same user then it match the user id then it allow add data before verify the with help of secret key
       const token = req.headers.authorization.split(" ")[1]
       const user=await jwt.verify(token,'DipSingh')
    //    console.log(user)
        next()

    }
    catch(err){
        console.log(err)
        return res.status(500).json({
            error:err
        })

    }
}