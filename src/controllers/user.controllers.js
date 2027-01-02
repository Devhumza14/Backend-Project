import {asyncHandler} from '../utils/asyncHandler.js'
import {ApiError} from '../utils/ApiError.js'
import {User} from '../models/user.model.js'
import { uploadOnCloudinary } from '../utils/cloudinary.js'
import {ApiResponse} from '../utils/ApiResponse.js' 

const registerUser = asyncHandler( async (req,res)=>{

    // get user detail from front end 
        // validation of details - not empty
        // check if user already exists : username and email
        // check for images , check for avatar
        // upload them to cloudinary , avatar
        // create user object, create entry in db
        // remove password and refresh token field as db send the response back whatever is saved on it
        // check user creation
        // return response
    
    const {fullName, username, email, password} = req.body
    // console.log(`email: ${email}` )
    if (
        [fullName, username, email , password].some((field) => !field || field.trim() === "" )
    ) { 
        throw new ApiError(400,"All fields are required")
        
    }
    
    if (!email.includes("@")) {
        throw new ApiError(400, "email must contain @ sign in it")
        
    }

    const existedUser = await User.findOne({
        $or:[{ username },{ email }]
    })

    if (existedUser) {
        throw new ApiError(409,"User already existed with email or username")
    }

    const avatarLocalPath = req.files?.avatar?.[0]?.path;
    const coverImageLocalPath = req.files?.coverImage?.[0]?.path;

    if (!avatarLocalPath) {
        throw new ApiError(400, "avatar file is required")
        
    }


    const avatar = await uploadOnCloudinary(avatarLocalPath)

    let coverImage;
    
    if (coverImageLocalPath) {
        coverImage = await uploadOnCloudinary(coverImageLocalPath)

        
    }

    
    if(!avatar){
        throw new ApiError(400, "avatar file is required")
    }

    const user = await User.create({
        fullName,
        avatar: avatar.url,
        coverImage: coverImage?.url || "",
        email,
        username: username.toLowerCase(),
        password,
    })

    const createdUser = await User.findById(user._id).select(
        "-password -refreshToken"
    )

    if(!createdUser){
        throw new ApiError(500,"Something went wrong while registering the user")
    }

    return res.status(201).json(
        new ApiResponse(200,createdUser,"User registered Successfully")
    )

})

export {registerUser}

