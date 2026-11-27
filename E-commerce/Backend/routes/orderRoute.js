import express from 'express';
import { allOrder, placeOrderCOD, placeOrderRazorpay, placeOrderStripe, updateStatus, userOrder } from '../controllers/orderController.js';
import adminAuth from '../middleware/adminAuth.js';
import authUser from '../middleware/auth.js';
const orderRouter = express.Router();

// admin features
orderRouter.post('/list' , adminAuth ,  allOrder);
orderRouter.post('/status' , adminAuth ,  updateStatus);

// payment features

orderRouter.post('/place' ,authUser,  placeOrderCOD);
orderRouter.post('/place/stripe' ,authUser, placeOrderStripe);
orderRouter.post('/place/razorpay' ,authUser, placeOrderRazorpay);

// user features
orderRouter.post('/userorders' ,authUser,  userOrder);

export default orderRouter;