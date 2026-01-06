const users = require("../models/userModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

// add User
exports.addUserController = async (req,res)=>{
    console.log("inside addUserController");
    const {username,email,password} = req.body
    try{
        const existingUser = await users.findOne({email})
        if(existingUser){
            res.status(406).json("User Already exist!!!")
        }else{
            const encryptPassword = await bcrypt.hash(password,10)
            const newUser = new users({
                username,email,password:encryptPassword,profilePic:""
            })
            await newUser.save()
            res.status(200).json(newUser)
        }        
    }catch(err){
        res.status(500).json(err)
        console.log(err);
        
    }
}

//login
exports.loginController = async (req,res)=>{
    console.log("inside loginController");
    const {email,password} = req.body
    try{
        const existingUser = await users.findOne({email})
        if(existingUser){
            const encryptpswd = await bcrypt.compare(password,existingUser.password)
            if( encryptpswd || password==existingUser.password){
                const token = jwt.sign({userId:existingUser._id},process.env.JWTPASSWORD)
                res.status(200).json({user:existingUser,token})
            }else{
             res.status(404).json("Password not matching!!")
            }
            
        }else{  
            res.status(404).json("User Not Exist!!")
        }        
    }catch(err){
        res.status(500).json(err)
        console.log(err);
        
    }
}


//edit user
exports.editUserController = async (req,res)=>{
    console.log("inside editUserController");
    const {profilePic} = req.body
    const userId = req.userId
    try{
        const existingUser = await users.findById({_id:userId})
        existingUser.profilePic = profilePic
        await existingUser.save()
        res.status(200).json(existingUser)       
    }catch(err){
        res.status(500).json(err)
        console.log(err);
        
    }
}


//get all users
exports.getAllUsersController = async (req,res)=>{
    console.log("inside getAllUsersController");
    try{
        const allUsers = await users.find().skip(1)
        res.status(200).json(allUsers)
    }catch(err){
        res.status(500).json(err)
        console.log(err);
        
    }
}
