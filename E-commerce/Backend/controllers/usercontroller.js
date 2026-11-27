import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import validator from "validator";
import usermodel from "../models/usermodel.js";


const createToken= (id) =>{
    return jwt.sign({id} , process.env.JWT_SECRET)
}

// route for user login
const LoginUser = async (req, res) => {
 try{
    const {email , password} = req.body;
    const user = await usermodel.findOne({email});
    if(!user){
        return res.json({success : false ,  message : "User not found"});
    }
    const isMatch = await bcrypt.compare(password , user.password);
    if(!isMatch){
        return res.json({success : false ,  message : "Invalid password"});
    }
    const token = createToken(user._id);
    res.json({success:true, token})
 } catch(error){
    console.log(error);
    res.json({success : false ,  message : "Something went wrong"});

 }
}

//route for register user
const RegisterUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // checking user exits or not
        const exits = await usermodel.findOne({email});
        if(exits){
            return res.json({success : false ,  message : "User already exits"});
        }
        // validation email formal and strong passowrd
        if(!validator.isEmail(email)){
            return res.json({success : false ,  message : "please enter a valid email"});
        }
        if(password.length < 8){
            return res.json({success : false ,  message : " please enter a strong password"});
        }
        // hashing user password
        const salt = await bcrypt.genSalt(10);
        const hashedpassword = await bcrypt.hash(password, salt);

        // new user
        const newUser = new usermodel({
            name,
            email,
            password : hashedpassword
        })
        const user = await newUser.save();

        const token = createToken(user._id);
        res.json({success:true, token})
        
    } catch (error) {
        console.log(error);
        res.json({success:false , message:error.message})
    }
}

// route for admin login 
const AdminLogin = async (req, res) => {
    try {
        const {email ,  password} = req.body;
        if (email === process.env.ADMIN_EMAIL && password ===process.env.ADMIN_PASSWORD) {
            const token = jwt.sign(email+password , process.env.JWT_SECRET)
            res.json({success:true , token})
        }else{
            res.json({success:false ,  message:"invalid credential"})
        }
        
    } catch (error) {
        console.log(error);
        res.json({success:false , message: error.message})
        
    }
    
}

export { AdminLogin, LoginUser, RegisterUser };

