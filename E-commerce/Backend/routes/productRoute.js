import express from "express";
import { addproduct, listproduct, removeproduct, singleproduct } from "../controllers/productController.js";
import adminAuth from "../middleware/adminAuth.js";
import upload from "../middleware/multer.js";

const productrouter = express.Router();

productrouter.post("/add",adminAuth,upload.fields([{name:'image1', maxCount:1},{name:'image2', maxCount:1},{name:'image3', maxCount:1},{name:'image4', maxCount:1}]), addproduct);
productrouter.get("/list", listproduct);
productrouter.delete("/remove",adminAuth, removeproduct);
productrouter.post("/single", singleproduct);

export default productrouter;