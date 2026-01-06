const testimonials = require("../models/testimonyModel")

// add testimony
exports.addTestimonyController = async (req,res)=>{
    console.log("inside addTestimonyController");
    const {name,email,message} = req.body
    try{
        const newTestimony = new testimonials({name,email,message})
        await newTestimony.save()
        res.status(200).json(newTestimony)
    }catch(err){
        res.status(500).json(err)
    }
}

// get all testimonials
exports.getAllTestimonyController = async (req,res)=>{
    console.log("inside getAllTestimonyController");
    try{
        const alltestimonials = await testimonials.find()
        res.status(200).json(alltestimonials)
    }catch(err){
        res.status(500).json(err)
    }
}

// update testimony status
exports.updateTestimonyController = async (req,res)=>{
    console.log("inside updateTestimonyController");
    const {id} = req.params
    const status = req.query.status
    try{
        const existingTestimony = await testimonials.findById({_id:id})
        existingTestimony.status = status
        await existingTestimony.save()
        res.status(200).json(existingTestimony)
    }catch(err){
        res.status(500).json(err)
    }
}


// get all approved testimonials
exports.getAllApprovedTestimonyController = async (req,res)=>{
    console.log("inside getAllApprovedTestimonyController");
    try{
        const alltestimonials = await testimonials.find({status:"Approved"})
        res.status(200).json(alltestimonials)
    }catch(err){
        res.status(500).json(err)
        console.log(err);
        
    }
}