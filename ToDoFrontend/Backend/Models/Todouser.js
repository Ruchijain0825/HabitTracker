import mongoose from "mongoose";
import validator from "validator"
const userSchema = new mongoose.Schema({
  name:
  {
    type:String,
    required:[true,"Name is required"],
  },
  email:
  {
    type:String,
    required:[true,"Email is required"],
    unique:true,
    validate:validator.isEmail
  },
  password:
  {
    type:String,
    required:[true,"password is required"],
    minlength:[6,'minimum length of password should be greater then 6 characters'],
    select:[true]
  }

},

{
    timestamps:true
});
export  default mongoose.model("Todouser",userSchema)