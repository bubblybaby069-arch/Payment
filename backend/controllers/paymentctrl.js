

const Stripe = require("stripe");
const productmodel  =require( "../model/product");


const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
 



//post /api/payment/checkout
exports.createCheckoutSession = async (req, res) => {
    try{
        const { cartItems } = req.body; //array: [{ producted, quantity}]

        //fetch product details from db

        const line_items  = await Promise.all(
            cartItems.map(async (item) => {
                const product = await productmodel.findById(item.productId);
                if (!product) throw new Error("Product not found");
                 
                return{
                    price_data: {
                    currency: "inr",
                    product_data: {
                     name: product.name,
                     description: product.description,
                    },
                    unit_amount: product.price * 100, //
                },
                quantity: item.quantity,
            };
        
           })
        );

//create stripe checkout session

const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items,
    mode: "payment",
    success_url: "http://localhost:5173/Success",
    cancel_url: "http://localhost:5173/cancel",
});

res.status(200).json({ url: session.url});
    } catch (error) {
        console.error("stripe error:", error.message);
        res.status(500).json({ error: "Payment session creation failed"});


    }
};

//cash on delivery controller
exports.cashOnDelivery = async (req, res) => {
    try {
        const { cartItems, user } = req.body;
        //basic validation 
        if (!cartItems || cartItems.length === 0) {
            return res.status(400).json({ errror: "Cart is empty"});

        }
        // you can save order to db here if needed
        //for now, just respond success
    

    res.status(200).json({
        status: "success",
        message: "Order placed successfully with cash on delivery",
        orderDetails: {
            user,
            cartItems,
            PaymentMethod: "COD",
        },
    });

}catch (error) {
    console.error("COD Error:", error.message);
    res.status(500).json({ error: "Failed to place COD order"});
}
};
