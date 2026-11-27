import { v2 as cloudinary } from "cloudinary";
import productmodels from "../models/productmodels.js";

// func foradd product
const addproduct = async(req , res) =>{
   try {
     const {name , description ,price , category , subCategory , sizes , bestseller} = req.body

     const image1 = req.files.image1 && req.files.image1[0]
     const image2 = req.files.image2 && req.files.image2[0]
     const image3 = req.files.image3 && req.files.image3[0]
     const image4 = req.files.image4 && req.files.image4[0]

     const images = [image1 , image2, image3 , image4].filter((item)=> item !=undefined)
     let imagesurl = await Promise.all(
      images.map(async (item) => {
         let result = await cloudinary.uploader.upload(item.path ,{resource_type:'image'});
         return result.secure_url
       })
     )

    const productData= {
      name ,
      description,
      price :Number(price),
      category ,
      subCategory ,
      sizes:JSON.parse(sizes) ,
      bestseller : bestseller === "true" ? true :false,
      image : imagesurl,
      date : Date.now()
    }
    console.log(productData);

    const product = new productmodels(productData) ;
    await product.save()

    res.json({success:true , message:"Product added successfully"})

    } catch (error) {
        console.log(error)
        res.json({success:false , message: error.message})
    
   }
}

// func for listproduct
const listproduct = async(req , res) =>{
    try {
      const products = await productmodels.find({});
      res.json({success:true , products})
      
    } catch (error) {
       console.log(error)
       res.json({success:false , message: error.message})
      
    }
}

// func for removing product
const removeproduct = async(req , res) =>{
  try {
    await productmodels.findByIdAndDelete(req.body.id);
    res.json({success:true ,  message: "product removed successfully"})
  } catch (error) {
    console.log(error)
    res.json({success:false , message: error.message})
  }
    
}

// func for single product info
const singleproduct = async(req , res) =>{
  try {
    const {productId}=req.body
    const products = await productmodels.findById(productId)
    res.json({success : true , products})
  
  } catch (error) {
    console.log(error)
    res.json({success:false , message: error.message})
    
  }
    
}

export { addproduct, listproduct, removeproduct, singleproduct };
