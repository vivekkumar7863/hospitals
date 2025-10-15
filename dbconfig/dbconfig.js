// let mongoose=require("mongoose")
// const con=mongoose.connect("mongodb://127.0.0.1:27017/db9amnew")



const mongoose=require("mongoose")
require("dotenv").config()

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Conncted");
    
})
.catch((err)=>{
     console.log(err);  
})

module.exports=mongoose  















