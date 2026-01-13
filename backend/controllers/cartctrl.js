const cartmodel = require("../model/cart");
const productmodel = require("../model/product");


exports.addtocart = async (req, res) => {
    try {
        const { quantity, productId } = req.body;
        const product = await productmodel.findById(productId)
        if (!product) {
            return res.status(404).json({ message: "product not found" });
        }
        const existingItem = await cartmodel.findOne({ productId });
        if (existingItem) {
            existingItem.quantity += quantity;
            await existingItem.save();
            return res.status(200).json({ message: "cart updated", cartitem: existingItem });
        }
        const cartitem = new cart({


            productId,
            quantity: quantity || 1,
        })
        await cartitem.save();
        res.status(201).json({ message: "product added to cart", cartitem });
    } catch (error) {
        res.status(500).json({ error: error.message });

    }
}
exports.getcartitems = async (req, res) => {
    try {
        const item = await cartmodel.find().populate('productId');
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}