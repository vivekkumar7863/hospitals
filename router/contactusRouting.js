let express=require("express")
let nodemailer=require("nodemailer")  
let contactusRouting=express.Router()       

contactusRouting.post("/contactus",async (req,res)=>{
    const {name,phone,email,subject,message}=req.body;   
    try{
      let transport=nodemailer.createTransport({   
        service:"gmail",
        auth:{
          user:"vivekkumar64636@gmail.com",         
          pass:"gkvk knsb jpox hgly"
        }
      });
      let mailOption={
        from:"vivekkumar64636@gmail.com",    
        to:"52vivekkm789@gmail.com",
        subject:"Contact form",
        text:`
         Hi 
         Name:${name}, 
         Phone:${phone},
         Email:${email},
         Subject:${subject},
         Message:${message}, `,
      };
      transport.sendMail(mailOption,(err,info)=>{
        if (err) throw err;
        res.send("mail send successfully...");     
           
      })         
    }
    catch(err)
    {
        res.send(err) 
    }
})   



module.exports=contactusRouting            


































