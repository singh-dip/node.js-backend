const express = require('express')
const app = express()
const userRouter = require('./Routes/user')
const userContact = require('./Routes/contact')
// middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
// routes
app.use('/user', userRouter)
app.use('/contact', userContact)

const mongoose = require('mongoose')
mongoose.connect("mongodb+srv://sdip92417_db_user:sdip92417_db_user@cluster0.wzalsy5.mongodb.net/").then(() => {
    console.log('database connected...')
}).catch(error => console.log(error))





module.exports = app