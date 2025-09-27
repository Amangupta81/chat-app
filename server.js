require('dotenv').config();
const express=require('express');

const app=express()
const Http=require('http').createServer(app)

const PORT=process.env.PORT || 5000;

Http.listen(PORT,() =>{
    console.log(`Server is running on port ${PORT}`)
})

app.use(express.static(__dirname+'/public'))

app.get('/',(req,res) =>{
    res.sendFile(__dirname +'/index.html');
})


//Socket Programming
const io=require('socket.io')(Http)

io.on('connection', (socket) => {
    console.log('Connected...')
    socket.on('message', (msg) => {
        socket.broadcast.emit('message', msg)
    })

})