const express= require('express')
const { request } = require('http')
const server=express()

// var name="Kushitha"
// var dept = "ISE"
// var email = "Kushi@gmail.com"
// var college = "Sahyadri"
// var usn ="054"
server.get('/',(request,respone)=>{
    respone.send(name+" "+dept+" "+email+" "+college+" "+usn)
})

server.listen(3000,() =>{
    console.log('Server started')
})

// server.get('/login',(request,response)=>{
//     const email = request.query.email;
//     const password = request.query.password;
//     if(email=="kushi@gmail.com" && password=="123")
//         response.send("Login Sucessfull")
//     else
//         response.send("Login Failed")

// })
server.use(express.json())
let students=[]
server.get('/students',(request,response)=>{
    response.send(students)
})
server.delete('/student/:usn',(request,response)=>{
    students=students.filter((student)=>
        student.usn!=request.params.usn)
})
server.post
server.post('/login',(request,response)=>{
    const email = request.body.email;
    const password = request.body.password;

    console.log(email)
    console.log(password)
    if(email=="kushi@gmail.com" && password=="123")
        response.send("Login Sucessfull")
    else
        response.send("Login Failed")

})

server.post('/createProfile',(request,response)=>{
    const name = request.body.name;
    const dept = request.body.dept;
    const college = request.body.college;
    const email = request.body.email;
    const usn = request.body.usn;
    console.log("Profile created:", { name, dept, college, email, usn })
    
})

server.get('/postprofile',(request,response)=>{
    response.send(name+" "+dept+" "+email+" "+college+" "+usn) 
})
