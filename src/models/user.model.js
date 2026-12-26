import mongoose, {Schema} from "mongoose";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";



const userSchema = new Schema(
    {
        username:{
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            index: true
        },

        email:{
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            index: true
        },

        fullname:{
            type: String,
            required: true,
            trim: true,
            index: true
        },

        avatar:{
            type: String,  // url // cloudinary service 
            required: true,
            unique: true,
        },

        coverImage:{
            type: String,
        },

        watchHistory:[
            {
                type: Schema.Types.ObjectId,
                ref: "Video"

            }
          
        ],

        password:{
            type: String,
            required: [true, "Password Required"], // we true field we can give a custom message


        },

        refreshToken:{
            type: String
        }




    }

,{timestamps : true})

userSchema.pre("save", async function (next){
    if(!this.isModified("password")){
        return next()
    } 
    this.password = await bcrypt.hash(this.password , 10)
    next()
})

export const User = mongoose.model("User",userSchema)