const jwt = require("jsonwebtoken")

const jwtMiddleware = (req,res,next)=>{
    console.log("inside jwtmiddleware");
    const token = req.headers["authorization"].split(" ")[1]
 
    if(token){
        try{
            const jwtResponse = jwt.verify(token,process.env.JWTPASSWORD)
            req.userId = jwtResponse.userId
            console.log(jwtResponse);
            
            next()
        }catch(err){
            res.status(401).json("Authorization failed.. please login...")
            console.log(err);            
        }
    }else{
            res.status(401).json("Token Missing.. please login...")
    }
    
}

module.exports = jwtMiddleware