import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    contact:{
        type:String,
        required:true
    },
    role:{
        type:String,
        default:'admin'
    }
},{timestamps:true})

adminSchema.methods.toJSON = function () {
  let obj = this.toObject();
  delete obj.password;
  return obj;
};

export const Admin = mongoose.model('Admin',adminSchema)