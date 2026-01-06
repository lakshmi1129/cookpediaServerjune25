const recipes = require('../models/recipeModel')

// get all recipes
exports.getAllRecipeController = async (req,res)=>{
    console.log("inside getAllRecipeController");
    try{
        const allRecipes = await recipes.find()
        res.status(200).json(allRecipes)
    }catch(err){
        res.status(500).json(err)
    }
}

// get a recipes
exports.getARecipeController = async (req,res)=>{
    console.log("inside getARecipeController");
    const {id}= req.params
    try{
        const recipeDetails = await recipes.findById({_id:id})
        res.status(200).json(recipeDetails)
    }catch(err){
        res.status(500).json(err)
    }
}


// get related recipes
exports.getRelatedRecipeController = async (req,res)=>{
    console.log("inside getRelatedRecipeController");
    const cuisine = req.query.cuisine
    try{
        const allRelatedRecipe = await recipes.find({cuisine})
        res.status(200).json(allRelatedRecipe)
    }catch(err){
        res.status(500).json(err)
    }
}

// add new recipe
exports.addRecipeController = async (req,res)=>{
    console.log("inside addRecipeController");
    //1.  get data from req.body
    const { name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType} = req.body
    try{
        //2. check recipe already in model
        const existingRecipe = await recipes.findOne({name}) 
        if(existingRecipe){
            // 3. Recipe Already exist
            res.status(406).json("Recipe Already Exist!!!!")
        }else{
            // 4. add recipe
            const newRecipe = new recipes({
                name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType
            })
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }
    }catch(err){
        res.status(500).json(err)
    }
}

// update recipe
exports.UpdateRecipeController = async (req,res)=>{
    console.log("inside UpdateRecipeController");
    const {id} = req.params
    // get data from req.body
    const { name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType} = req.body
    try{
        const existingRecipe = await recipes.findOne({name}) 
        if(existingRecipe){
           const updateRecipe = await recipes.findByIdAndUpdate({_id:id},{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType},{new:true})
           res.status(200).json(updateRecipe)
        }
    }catch(err){
        res.status(500).json(err)
    }
}


// delete recipe
exports.deleteRecipeController = async (req,res)=>{
    console.log("inside deleteRecipeController");
    const {id} = req.params
    try{
        const removeRecipe = await recipes.findByIdAndDelete({_id:id}) 
        res.status(200).json(removeRecipe)
    }catch(err){
        res.status(500).json(err)
    }
}