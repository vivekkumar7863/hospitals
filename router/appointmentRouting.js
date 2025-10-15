let express=require("express")
let Appointment=require("../modal/appointmentModel")    
let appointmentRouting=express.Router()

appointmentRouting.post("/bookappointment",async (req,res)=>{
    try{
        let appointment=new Appointment(req.body)
        let result=await appointment.save()  
        res.send(result)
    }
    catch(err)
    {
        res.send(err) 
    }
})   


appointmentRouting.get("/bookappointment",async(req,res)=>{
     try{
        let appointment=await Appointment.find()   
        res.send(appointment)  
     }
     catch(err){
         res.send(err)  
     }          
})           




appointmentRouting.get("/bookappointment/:id",async(req,res)=>{
     try{
        let appointment=await Appointment.findOne({_id:req.params.id})   
        res.send(appointment)  
     }
     catch(err){
         res.send(err)  
     }          
})           


appointmentRouting.delete("/bookappointment/:id",async(req,res)=>{
     try{
        let appointment=await Appointment.deleteOne({_id:req.params.id})   
        res.send(appointment)  
     }
     catch(err){
         res.send(err)  
     }          
})  

appointmentRouting.put("/bookappointment/:id",async(req,res)=>{
     try{
        let appointment=await Appointment.updateOne({_id:req.params.id},{$set:req.body})   
        res.send(appointment)  
     }
     catch(err){
         res.send(err)  
     }          
})  







module.exports=appointmentRouting    















