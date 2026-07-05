const express = require('express')
const app = express()

app.get('/student', (req, res) => {
    const studentData = [
        { id: '01', firstname: 'dip', lastname: 'singh', collage: 'bhairahawa' },
        { id: '01', firstname: 'dip', lastname: 'singh', collage: 'bhairahawa' },
        { id: '01', firstname: 'dip', lastname: 'singh', collage: 'bhairahawa' }
    ]
    res.status(200).json(
        studentData
    )

})

app.get('/fruits', (req, res) => {
    const fruits = [
        { id: '3', name: 'mangoes' },
        { id: '045', name: 'red mangoes', location: 'siraha' },
        { id: '05', name: 'yellow managoes', location: 'sapatari' }
    ]
    res.status(200).json(
        fruits
    )
})


 
module.exports = app