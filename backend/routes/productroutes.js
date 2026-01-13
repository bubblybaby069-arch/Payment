const express=require('express');
const upload = require('../middleware/uppload');
const { addProduct, getProducts, deleteProduct } = require('../controllers/productctrl');
const router=express.Router();



router.post("/add",upload.single('image'),addProduct);
router.get("/",getProducts)
router.delete('/delete/:id',deleteProduct);
module.exports=router;