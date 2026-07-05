const http = require('http')
const apps=require('./app')
const server= http.createServer(apps)
server.listen(3000,()=>{
    console.log('server is running..')
})