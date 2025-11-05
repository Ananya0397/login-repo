// console.log("task 1")
// setTimeout(()=>{
// console.log("task 2") 
// setTimeout(()=>{
// console.log("task 3") 
// setTimeout(()=>{
// console.log("task 4") 
// setTimeout(()=>{
// console.log("task 5")  
// setTimeout(()=>{
// console.log("task 6")    
// },10000)  
// },1000)   
// },7000)   
// },2000)   
// },4000)


// async function main(){
//     await task1();
//     await task2();
//     await task3();
//     await task4();
//     await task5();
// }
// main();
// async function task1(){
//     console.log("task 1")
// }
// async function task2(){
//     return  new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//      console.log("task 2")
//      resolve("excecuted");
// },4000);
//     })
// }
// async function task3(){
//     return  new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//      console.log("task 3")
//      resolve("excecuted");
// },2000);
//     })
// }
// async function task4(){
//     return  new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//      console.log("task 4")
//      resolve("excecuted");
// },7000);
//     })
// }
// async function task5(){
//     return  new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//      console.log("task 5")
//      resolve("excecuted");
// },1000);
//     })
// }

const websocket=require('ws');
const chatServer=new websocket.Server({port:3003});
console.log('Server started')
let messages=[];
chatServer.on('connection',(ws)=>{
    ws.on('message',(message)=>{
        console.log('Someone sent ${message}')
        chatServer.clients.forEach((client)=>{
            client.send(message.toString())
        })
    })
    ws.on('close',()=>{
        console.log('tata bye bye')
    })
})
