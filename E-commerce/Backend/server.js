import cors from 'cors';
import 'dotenv/config';
import express from 'express';
import connectCloudinary from './config/cloudinary.js';
import connectDB from './config/mongodb.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';
import productRouter from './routes/productRoute.js';
import userrouter from './routes/userRoute.js';

// App config
const app = express();
const port = process.env.PORT || 4000;

connectCloudinary();

// App middleware
app.use(cors());
app.use(express.json());

// Database connection check before every request
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("DB Connection Error:", error);
        res.status(500).json({ success: false, message: "Database connection failed" });
    }
});

// Api 
app.use('/api/user', userrouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter);

app.get('/', (req, res) => {
    res.send('API is running');
});

app.listen(port, () => {
    console.log(`Server is running on port : ` + port);
});

export default app;