const mongoose=require('mongoose')
const Joi = require('joi');
const userSchema=new mongoose.Schema(
    {
        firstname:{type:String,required:true,trim:true,minlength:2},
        lastname:{type:String,required:true,trim:true,minlength:2},
        email:{type:String,required:true,unique:true,lowercase:true,trim:true},
        passwordHash:{type:String,require:true}
    },
    {timestamps:true}
)
const User=mongoose.model('User',userSchema);
//verification
const registerSchema=Joi.object({
    firstname:Joi.string().min(2).required(),
    lastname:Joi.string().min(2).required(),
    email:Joi.string().email().required(),
    password:Joi.string().min(6).required()
});
const loginSchema=Joi.object({
   email:Joi.string().email().required(),
   password:Joi.string().min(6).required()
});
module.exports={User,registerSchema,loginSchema};