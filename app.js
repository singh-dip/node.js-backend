const express = require('express')
const app = express()
const userRouter =require('./Routes/user')
app.use('/user',userRouter)
const userContact=require('./Routes/contact')
app.use('/contact',userContact)

module.exports = app