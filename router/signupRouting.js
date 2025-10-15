const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require('bcryptjs');
const Signup = require("../modal/signupmodel");
const loginMiddleware = require("./loginMiddleware");
const crypto = require("crypto");
const nodemailer = require("nodemailer");   
require("dotenv").config();

const signupRouting = express.Router();

signupRouting.post("/signup", async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;

    const existingUser = await Signup.findOne({ email });
    if (existingUser) {
      return res.status(400).send("User already exists");  
    }

    const hashedPassword = await bcrypt.hash(password, 10);   

    const newUser = new Signup({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
    });

    const result = await newUser.save();
    res.status(201).send(result);
  } catch (err) {
    console.error("Signup Error:", err);
    res.status(500).send("Error registering user");
  }
});

signupRouting.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await Signup.findOne({ email });

  if (!user) {
    return res.send("Invalid");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.send("Invalid");
  }

  const payload = {
    user: { id: user._id },
  };

  jwt.sign(payload, "JSONString123", { expiresIn: 36000 }, (err, token) => {
    if (err) throw err;
    res.send({ token });
  });
});

signupRouting.post("/forgotdata", async (req, res) => {
  try {
    const { email } = req.body;
    const user = await Signup.findOne({ email });

    if (!user) {
      return res.status(404).send("No user found");
    }

    const token = crypto.randomBytes(32).toString("hex");
    user.resetToken = token;
    user.resetTokenExpiry = Date.now() + 3600000; // 1 hour
    await user.save();

    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: "vivekkumar64636@gmail.com",
        pass: "gkvk knsb jpox hgly",
      },
    });

    const resetLink = `http://localhost:3000/reset-password/${token}`;

    await transporter.sendMail({
      from: "vivekkumar64636@gmail.com",  
      to: user.email,
      subject: "Password Reset",
      html: `<p>Click <a href="${resetLink}">here</a> to reset your password</p>`,
    });

    res.status(200).json({ message: "Password reset link sent to your email" });
  } catch (err) {
    res.status(500).json({ error: "Failed to process forgot password", details: err.message });
  }
});

   signupRouting.post("/reset-password/:token", async (req, res) => {
  try {
    const { token } = req.params;
    const { newPassword } = req.body;

    console.log("Reset password body:", req.body);

    if (!newPassword) {
      return res.status(400).json({ error: "New password is required" });
    }

    const user = await Signup.findOne({
      resetToken: token,
      resetTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).send("Invalid or expired token");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    user.resetToken = undefined;
    user.resetTokenExpiry = undefined;

    await user.save();

    res.status(200).send("Password has been reset successfully");
  } catch (err) {
    console.error("Reset password error:", err.message);
    res.status(500).send({ error: "Failed to reset password", details: err.message });
  }
});


signupRouting.post("/signup",async(req,res)=>{
    const name=req.body.name;   
    const email=req.body.email;   
    const password=bcrypt.hashSync(req.body.password,10);   
    const phone=req.body.phone;   
    const address=req.body.address;      
   try{
    let signup=new Signup({name,email,password,phone,address})
    let result= await signup.save();
    res.send(result)
   }
   catch(err)
   {
      res.send("Error",err)     
   }
})
signupRouting.post("/login",async(req,res)=>{
    const {email,password}=req.body;
    let exists=await Signup.findOne({email:email});
    if(!exists){
        res.send("Invalid")   
    }
    else if(!bcrypt.compareSync(password,exists.password)){
        res.send("Valid")   
        
    }
    else{
        let payload={
            user:{
                id:exists._id,
            }
        }
        jwt.sign(payload,"JSONString123",{expiresIn:36000},(err,token)=>{
          if(err) throw err;
          res.send({token})     
        })       
    }
})   

signupRouting.get("/admindashboard",loginMiddleware,(req,res)=>{
    res.send("Admin")
})

module.exports=signupRouting     
























