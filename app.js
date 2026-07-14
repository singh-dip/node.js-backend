require('dotenv').config();
const express = require('express')
const fileUpload=require("express-fileupload")

const app = express()

const userRouter = require('./Routes/user')
const userContact = require('./Routes/contact')
// middleware
app.use(express.json())
app.use(fileUpload({
     useTempFiles : true,
    tempFileDir : '/tmp/'
}));
app.use(express.urlencoded({ extended: true }))
// routes
app.use('/user', userRouter)
app.use('/contact', userContact)

const mongoose = require('mongoose')

mongoose.connect(process.env.DATABASE_URL).then(() => {
    console.log('database connected...')
}).catch(error => console.log(error))





module.exports = app