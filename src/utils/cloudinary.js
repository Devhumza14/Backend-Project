import { v2 as cloudinary } from 'cloudinary'
import fs from "fs"

cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const uploadOnCloudinary = async (localfilepath)=>{
    /// upload file on cloudinary

    try {
        if(!localfilepath) return null
        const response = await cloudinary.uploader.upload(localfilepath,{
        resource_type: "auto"

        // file has been uploaded successfully  
    })
    // console.log("file has been uploaded", response.url)
    fs.unlinkSync(localfilepath)
    return response
    } catch (error) {
        fs.unlinkSync(localfilepath)  // removes the temp file on server if in case the upload on cloudinary failed
        return null
    }
    
}


export {uploadOnCloudinary}

// cloudinary.v2.uploader.upload("https://wikimedia.org",
//   { public_id: "olympic_flag" }, 
//   function(error, result) {console.log(result); });
