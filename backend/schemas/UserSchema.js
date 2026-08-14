const {Schema}=require("mongoose");
const UserSchema=new Schema({
    name:{
        type:String,
        required:true,
        minlength:3,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        minlength:3
    },
    password:{
        type:String,
        required:true,
        minlength:3
    }


});
module.exports={UserSchema};