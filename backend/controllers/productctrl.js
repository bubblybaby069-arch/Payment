
const Product = require('../model/product');

exports.addProduct =  async(req, res) => {
    try {
        const { name,price } = req.body;
        const imagePath= req.file ? `/uploads/${req.file.filename}` : null;
        const product = new Product({
        name,
        price,
        image: imagePath
        })
        await product.save();
        res.status(201).json(  product );

    } catch (error) {
        console.error( error);
        res.status(500).json({  error: "failed to add product" });
    }
}
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.status(200).json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "failed to get products" });
    }
}
exports.deleteProduct = async (req, res) => {
    try{
        await Product.findByIdAndDelete(req. params.id);
        res.json({ message: 'Product deleted'});
    } catch (error) {
        res.status(500).json({ error: error.message});
}
};