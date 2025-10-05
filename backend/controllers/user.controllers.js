import { User } from "../models/user.models.js";
import bcrypt from "bcrypt";
import crypto from "crypto"


export const Login = async(req, res) => {
    let {username, password} = req.body;
    if(!username || !password) {
        return res.status(400).json({
            message:"All fields are required"
        })
    }
    try{
        let user = await User.findOne({username});
        if(!user){
            return res.status(404).json({
                message: "user not found"
            })
        }
        let isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({
                message:"username or password is incorrect"
            })
        };

        let token = crypto.randomBytes(20).toString("hex");
        user.token = token;
        await user.save();
        return res.status(200).json({
            token:token
        });
    }
    catch(e){
        return res.status(500).json({
            message: `Something went wrong ${e}`
        })
    }
}

export const Register = async(req,res) => {
    let {username, name, password} = req.body;
    if(!username || !name || !password){
        return res.status(400).json({
            message:"All feilds are required"
        })
    }
    try{
        let existingUser = await User.findOne({username});
        if(existingUser) {
            return res.status(400).json({
                message:"User is already exists"
            })
        }
        let hashedPassword  = await bcrypt.hash(password, 10);

        let newUser = new User({
            name:name,
            username:username,
            password:hashedPassword
        });

        await newUser.save();

        return res.status(200).json({
            message:"User created sucessfully"
        });
    }
    catch(e) {
        return res.status(500).json({message:`Something went wrong ${e}`});
    }
}