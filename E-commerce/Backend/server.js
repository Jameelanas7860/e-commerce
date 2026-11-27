import cors from 'cors';
import 'dotenv/config';
import express from 'express';
import connectCloudinary from './config/cloudinary.js';
import connectDB from './config/mongodb.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';
import productRouter from './routes/productRoute.js';
import userrouter from './routes/userRoute.js';

//App config

const app = express();
const port = process.env.PORT || 4000;
console.log("MongoDB URI loaded:", !!process.env.MONGODB_URI);
connectDB()
connectCloudinary()
console.log("Cloudinary Name:", process.env.CLOUDINARY_NAME);
console.log("Cloudinary Key:", process.env.CLOUDINARY_API_KEY ? "Loaded" : "Missing");
console.log("Cloudinary Secret:", process.env.CLOUDINARY_SECRET_KEY ? "Loaded" : "Missing");

// App middleware
app.use(cors());
app.use(express.json());

// Api 
app.use('/api/user' , userrouter);
app.use('/api/product' , productRouter);
app.use('/api/cart' , cartRouter);
app.use('/api/order' , orderRouter);

app.get('/', (req, res) => {
    res.send('API is running');
});

app.listen(port, () => {
    console.log(`Server is running on port : ` + port);
});

console.log("MongoDB URI loaded:", !!process.env.MONGODB_URI);