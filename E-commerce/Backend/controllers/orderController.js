import ordermodel from "../models/ordermodel.js";
import usermodel from "../models/usermodel.js";

// placing order COD method
const placeOrderCOD = async (req, res) => {
    try {
        const { userId, items,  amount , address} = req.body;
    
        const orderData = {
            userId,
            items,
            amount,
            address,
            paymentmethod : "COD",
            payment : false,
            date : Date.now()
        }

        const newOrder = new ordermodel(orderData);
        await newOrder.save();
       
        await usermodel.findByIdAndUpdate(userId , {cartData : {}});

        res.json({success : true , message : "Order Placed Successfully"});
    
    } catch (error) {
        console.log(error);
        res.json({success : false , message : error.message});
    }
}

// placing order Stripe method
const placeOrderStripe = async (req, res) => {}

// placing order Razorpay method
const placeOrderRazorpay = async (req, res) => {}

// all order data from Admin Panel
const allOrder = async (req, res) => {
    try{
        const orders = await ordermodel.find({});
        res.json({success : true , orders});

    }catch (error) {
        console.log(error);
        res.json({success : false , message : error.message});
    }
}

// user order data from frontend
const userOrder = async (req, res) => {
    try {
        const { userId } = req.body;
        const orders = await ordermodel.find({userId});
        res.json({success : true , orders});
        
    } catch (error) {
       console.log(error);
       res.json({success : false , message : error.message}); 
    }
}

// update order status from Admin panel
const updateStatus = async (req, res) => {
    try {
        const {orderId , status} = req.body;

        await ordermodel.findByIdAndUpdate(orderId , {status})
        res.json({success : true , message : "status updated"  })

    } catch (error) {
       console.log(error);
       res.json({success : false , message : error.message}); 
    }
}

export { allOrder, placeOrderCOD, placeOrderRazorpay, placeOrderStripe, updateStatus, userOrder };

