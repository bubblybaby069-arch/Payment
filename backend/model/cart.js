const mongoose = require("mongoose");

const Cartschema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId, // actual product reference
        ref:"Product", //refers to product moddel
        required: true,

    },
    quantity: {
        type: Number,
        default: 1,
    },
});

const cartmodel = mongoose.model("cart", Cartschema);
module.exports = cartmodel;


//  const productmodel= mongoose.model('Product',productSchema);
//     module. exports= productmodel;