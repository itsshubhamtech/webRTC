import mongoose from "mongoose";
import { Schema } from "mongoose";

let userSchema = new Schema({
    username:{
        type:String,
        required:true
    },
    name:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    token:{
        type:String
    }
});

const User = mongoose.model("User", userSchema);

export {User};
