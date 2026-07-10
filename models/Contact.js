const mongoose= require('mongoose')
const studentSchema=new mongoose.Schema({
fullname:{type:String,required:true},
email:{type:String,required:true},
phone:Number,
gender:{type:String},
address:{type:String},
userId:{type:String}
})
module.exports= mongoose.model('contact',studentSchema)