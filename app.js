require('dotenv').config();
const express = require('express')
const fileUpload=require("express-fileupload")
const rateLimit=require("express-rate-limit")
const app = express()

const userRouter = require('./Routes/user')
const userContact = require('./Routes/contact')
// middleware
app.use(express.json())
app.use(fileUpload({
     useTempFiles : true,
    tempFileDir : '/tmp/'
}));
const limiter = rateLimit({
	windowMs:  60 * 1000, // 15 minutes
	limit: 5, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
	ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
	// store: ... , // Redis, Memcached, etc. See below.
})

app.use(limiter)
app.use(express.urlencoded({ extended: true }))
// routes
app.use('/user', userRouter)
app.use('/contact', userContact)

const mongoose = require('mongoose')

mongoose.connect(process.env.DATABASE_URL).then(() => {
    console.log('database connected...')
}).catch(error => console.log(error))





module.exports = app