const bcrypt=require("bcrypt");
const {UserModel}=require("../models/UserModel");
const SignupController =async(req,res)=>{
 const {name,email,password}=req.body;
 const hashedPassword=await bcrypt.hash(password,10);
 const emailExists=await UserModel.findOne({email});
 if(emailExists){
    return res.status(400).json({message: "Email already Exists"});
 }
await UserModel.create({name,email,password:hashedPassword});
 res.status(201).json({message: "User created successfully"});
}
module.exports=SignupController;