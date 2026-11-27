
import usermodel from "../models/usermodel.js";

// addtocart func
const addtocart = async (req, res) => {
    try {
        const {userId , itemId , size} = req.body;
         
        const userData = await usermodel.findById(userId);
        let cartData = await userData.cartdata;

        if(cartData[itemId]){
            if(cartData[itemId][size]){
              cartData[itemId][size] += 1;  
        }else{
            cartData[itemId][size] = 1;
        }
    }else{
        cartData[itemId] = {};
        cartData[itemId][size] = 1;
    }
    await usermodel.findByIdAndUpdate(userId , {cartdata: cartData});

    res.json({success: true , message: "Item added to cart successfully"});

    } catch (error) {
        console.log(error);
        res.json({success: false , message: error.message});
    }
}



// updatecart func
const updatecart = async (req, res) => {
    try{
    const {userId , itemId , size , quantity} = req.body;
         
    const userData = await usermodel.findById(userId);
    let cartData = await userData.cartdata;

    cartData[itemId][size] = quantity;

    await usermodel.findByIdAndUpdate(userId , {cartdata: cartData});
    res.json({success: true , message: "Item added to cart successfully"});

    }catch(error){
       console.log(error);
       res.json({success: false , message: error.message}); 
    }
}

// getusercart func
const getusercart = async (req, res) => {
    try{
    const {userId} = req.body;
    const userData = await usermodel.findById(userId);
    let cartData = await userData.cartdata;

    res.json({success: true , message: "Cart data fetched successfully" , cartData});

    }catch(error){
       console.log(error);
       res.json({success: false , message: error.message});
    }   
}

export { addtocart, getusercart, updatecart };
