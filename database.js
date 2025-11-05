
const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://ananya30:ananya2005@cluster0.krbp3w0.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

// //add professor
// async function addProfessor() {
//  const database=client.db("college")
//  const profCollection=database.collection("professors")
//  await profCollection
//  .insertOne({
//     name:"shravya",
//     email:"shravya@gmail.com",
//     age:40,
//     salary:50000,
//     dept:"CSE",
//     phone:9106951234
//  })
//  .then(()=>{
//         console.log("Executed");
//     })
//     .catch((error)=>{
//         console.log(error)
//     })
// }
// //addProfessor()
// async function professorList(){
//     const database=client.db("college");
//     const profCollection=database.collection("professors");
//     const data=await profCollection.find({'salary':{$lt:4000000}}).toArray()
//     console.log(data);
// }
// professorList();
const express= require('express')
const { request } = require('http')
const app=express()
app.use(express.json())
async function updateProfessor(){
    const database=client.db("college");
     const profCollection=database.collection("professors");
     await profCollection.updateOne(
        {name:"ananya"},
        {
            $set:{salary:"80000"}
        }
     );
}
// updateProfessor()
async function deleteProfessor(){
    const database=client.db("college");
     const profCollection=database.collection("professors");
     await profCollection.deleteOne(
        {name:"shravya"},
        
     );
}
// deleteProfessor()

app.post("/professor",async(request,response)=>{
    const{name,email,age,salary,dept,phone}=request.body;
    const database=client.db("college");
    const profCollection=database.collection("professors");
     await profCollection
 .insertOne({
    name:"shravya",
    email:"shravya@gmail.com",
    age:40,
    salary:50000,
    dept:"CSE",
    phone:9106951234
 })
 .then(()=>{
        console.log("Executed");
        return response.send("Added");
    })
    .catch((error)=>{
        console.log(error)
    });
});
app.listen(3000,(request,response)=>{
    console.log("server started")
});