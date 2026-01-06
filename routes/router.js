const express = require("express")
const recipeController = require("../controllers/recipeController")
const testimonyController = require("../controllers/testimonyController")
const userController = require("../controllers/userController")
const jwtMiddleware = require("../middleware/jwtMiddleware")
const downloadRecipeController = require("../controllers/downloadRecipeController")
const saveRecipeController = require("../controllers/saveRecipeController")


const router = new express.Router()

// all-recipes get
router.get("/all-recipes",recipeController.getAllRecipeController)

// add-testimony
router.post("/add-testimony",testimonyController.addTestimonyController)

// add-User
router.post("/add-user",userController.addUserController)

// login
router.post("/login",userController.loginController)

// get single recipe
router.get("/recipe/:id/view",jwtMiddleware,recipeController.getARecipeController)

// get related recipe
router.get("/related-recipes",jwtMiddleware,recipeController.getRelatedRecipeController)


// download recipe
router.post("/recipe/:id/download",jwtMiddleware,downloadRecipeController.addToDownloadRecipeController)


// save recipe
router.post("/recipe/:id/save",jwtMiddleware,saveRecipeController.addTosaveRecipeController)

// get saved recipe
router.get("/get-saved-recipes",jwtMiddleware,saveRecipeController.getSavedRecipeController)

// delete saved recipe
router.delete("/remove-saved-/:id/recipes",jwtMiddleware,saveRecipeController.removeSavedRecipeController)


// get user Download recipe
router.get("/user-downloads",jwtMiddleware,downloadRecipeController.getDownloadRecipeController)


// edit-user
router.post("/user/edit",jwtMiddleware,userController.editUserController)


// get-all-users
router.get("/all-users",jwtMiddleware,userController.getAllUsersController)


// get-all-downloads
router.get("/all-downloads",jwtMiddleware,downloadRecipeController.getAllDownloadRecipeController)

// get-all-testimonials
router.get("/all-testimony",jwtMiddleware,testimonyController.getAllTestimonyController)


// update-testimonials
router.get("/testimony/:id/update",jwtMiddleware,testimonyController.updateTestimonyController)

// get-approved-testimonials
router.get("/approved-testimony",testimonyController.getAllApprovedTestimonyController)


// Add recipe
router.post("/add-recipe",jwtMiddleware,recipeController.addRecipeController)

// update recipe
router.put("/recipe/:id/edit",jwtMiddleware,recipeController.UpdateRecipeController)

// delete recipe
router.delete("/recipe/:id/delete",jwtMiddleware,recipeController.deleteRecipeController)



module.exports = router