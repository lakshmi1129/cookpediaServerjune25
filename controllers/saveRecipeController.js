const saveRecipes= require("../models/saveRecipeModel")

// add to collection
exports.addTosaveRecipeController = async (req,res)=>{
    console.log("inside addTosaveRecipeController");
    const {id} = req.params
    const userId = req.userId
    const {name,image} = req.body
    console.log(id,userId,name,image);
    
    try{
        // check recipe already downloaded
        const existingRecipe = await saveRecipes.findOne({recipeId:id,userId})
        if(existingRecipe){
             res.status(406).json("Selected Recipe Already in your collection...!!!")
        }else{
           
            const newRecipe = new saveRecipes({
                recipeId:id,name,image,userId
            })
            await newRecipe.save()
             res.status(200).json(newRecipe)
        }
       
    }catch(err){
        res.status(500).json(err)
    }
}

// get saved recipe collection
exports.getSavedRecipeController = async (req,res)=>{
    console.log("inside getSavedRecipeController");
    const userId = req.userId   
    try{ 
        const userRecipes = await saveRecipes.find({userId})
        res.status(200).json(userRecipes)
       
    }catch(err){
        res.status(500).json(err)
    }
}

// delete saved recipe collection
exports.removeSavedRecipeController = async (req,res)=>{
    console.log("inside removeSavedRecipeController");
    const {id} = req.params
    try{ 
        const removeRecipe = await saveRecipes.findByIdAndDelete({_id:id})
        res.status(200).json(removeRecipe)
       
    }catch(err){
        res.status(500).json(err)
    }
}