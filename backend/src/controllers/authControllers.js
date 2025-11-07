import User from "../models/userModel.js";
import bcrypt from "bcryptjs"



export const signupUser = async (req, res) => {
    const {name, email, password, role} = req.body;


    const existUser = await User.findOne({email: email})

    if (existUser) {
        return res.status(400).json({message: "User already exists"});
    }

    const hashPassword = await bcrypt.hash(password, 10)

    const newUser = await User.create({
        name,
        email,
        password: hashPassword,
        role: role || "user",
    })

    return res.status(201).json({
        message: "User signup successfully",
        user: {
            id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role
        }
    })
}


export const loginUser = async (req, res) => {
    
    const {email, password} = req.body;

    const existUser = await User.findOne({email: email})
    if (!existUser) {
        return res.status(400).json({message: "Invalid email or password"});

    }

    const isPasswordValid = await bcrypt.compare(password, existUser.password);
    if (!isPasswordValid) {
        return res.status(400).json({message: "Invalid email or password"});

    }
    return res.status(200).json({
        message: "User Login successfully",
        user: {
            id: existUser._id,
            name: existUser.name,
            email: existUser.email,
            role: existUser.role
        }

    })
}




