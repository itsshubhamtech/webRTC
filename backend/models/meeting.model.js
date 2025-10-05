import mongoose from "mongoose";
import { Schema } from "mongoose";

let mettingSchema = new Schema({
    user_id:{
        type:String,
        required: true
    },
    meetingCode:{
        type:String,
        required:true
    },
    date:{
        type: Date,
        default: Date.now()
    }
});

let Meeting = mongoose.model("Meeting", mettingSchema);

export {Meeting};