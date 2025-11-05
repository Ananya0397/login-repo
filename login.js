const express=require('express')
const EventEmitter=require('events')
const event = new EventEmitter()
const app=express()
app.use(express.json())

const nodemailer=require('nodemailer')
const password="yukp cvdi pfqk fnzj"
console.log(password)
async function sendEmail(title,content){
    let transporter=nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:"mkananya15@gmail.com",
            pass:password
        
    }
})
const mailOptions={
        from:'<mkananya15@gmail.com',
        to:'gowdakushitha2005@gmail.com',
        subject:'Kushi kushiiii your food is ready',
        text:'Come and have it fast',
    }
    const info=await transporter.sendMail(mailOptions)
    console.log(info)
}
event.on('login-success',()=>{
    console.log('Someone logged in from sahyadri backend workshop')
    sendEmail('Login successful','Someone logged n with ur email! is it you')
})
event.on('login-failed',()=>{
    console.log('Someone logged in from sahyadri backend workshop')
    sendEmail('Login failed','Someone logged n with ur email! is it you?if not reset ur password')
})
app.post('/login',(request,response)=>{
    const{email,password}=request.body;
    if(email=="mkananya15@gmail.com"&& password=="pass123"){
        event.emit('login-success')
    }else{
        event.emit('login-failed')
    }
    response.send(200)
})
app.listen(3005,()=>{
    console.log('Server Started')
})

