const mongoose = require("mongoose")

const connectionString = process.env.CONNECTIONSTRING

mongoose.connect(connectionString).then((res)=>{
    console.log("MongoDB Connected Successfully with server");
}).catch((err)=>{
    console.log("MongoDB Atlas connection Failed");
    console.log(err);
})