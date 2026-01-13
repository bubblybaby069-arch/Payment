const { addtocart, getcartitems } = require("../controllers/cartctrl");

const cartRouter = require("express").Router();

cartRouter.post('/add',addtocart)
cartRouter.get('/',getcartitems)

module.exports = cartRouter;