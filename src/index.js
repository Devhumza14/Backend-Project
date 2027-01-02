// require("dotenv").config({path: "./env"})
// import dotenv from "dotenv"  // i am using it with the server running script
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import { app } from "./app.js";
import connectDB from "./db/index.js";
// import mongoose from "mongoose";
// dotenv.config({
//    quiet: true
// })


connectDB()
.then(()=>{
    app.on("error",(error)=>{
        console.log("express app error ", error)
        throw error
    })

    app.listen(process.env.PORT || 8000,()=>{
        console.log("App is listening at ", process.env.PORT || 8000)

    })
})
.catch((error)=>{
    console.log("Mongo DB connection error is ", error)
})


// console.log("PORT:", process.env.PORT);

















/*
;(async ()=>{
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        app.on("error",(error)=>{
            console.log("The error while connection to database from express is ", error)
            throw error
        })

        app.listen(process.env.PORT,()=>{
            console.log(`App is succesfully connected to database and listening at ${process.env.PORT}`)
        })

    } catch (error) {
        console.error("Error is", error)
        throw error;
        
    }
})()

*/
