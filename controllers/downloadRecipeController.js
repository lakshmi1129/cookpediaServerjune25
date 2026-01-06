const downloadRecipes= require("../models/downloadModel")

// add to downloadRecipes
exports.addToDownloadRecipeController = async (req,res)=>{
    console.log("inside addRoDownloadRecipeController");
    const {id} = req.params
    const userId = req.userId
    const {name,image,cuisine} = req.body
    console.log(id,userId,name,image,cuisine);
    
    try{
        // check recipe already downloaded
        const existingDownload = await downloadRecipes.findOne({recipeId:id})
        if(existingDownload){
            // increment count value
            existingDownload.count += 1
            await existingDownload.save()
             res.status(200).json(existingDownload)
        }else{
            // add recipe to download DB
            const newRecipe = new downloadRecipes({
                recipeId:id,recipeName:name,recipeImage:image,recipeCuisine:cuisine,count:1,userId
            })
            await newRecipe.save()
             res.status(200).json(newRecipe)
        }
       
    }catch(err){
        res.status(500).json(err)
    }
}

// get downloadRecipes
exports.getDownloadRecipeController = async (req,res)=>{
    console.log("inside getDownloadRecipeController");
    const userId = req.userId
    try{
        // check recipe already downloaded
        const alluserDownloads = await downloadRecipes.find({userId})
        res.status(200).json(alluserDownloads)
    }catch(err){
        res.status(500).json(err)
    }
}

// get all downloadRecipes
exports.getAllDownloadRecipeController = async (req,res)=>{
    console.log("inside getAllDownloadRecipeController");
    try{
        const alluserDownloads = await downloadRecipes.find()
        res.status(200).json(alluserDownloads)
    }catch(err){
        res.status(500).json(err)
    }
}