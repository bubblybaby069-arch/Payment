const express = require('express');
const { createCheckoutSession, cashOnDelivery } = require('../controllers/paymentctrl');
const Router=express.Router();

Router.post('/checkout',createCheckoutSession)
Router.post('/cod',cashOnDelivery)

module.exports=Router;
