const { loginAdmin } = require("../controllers/adminCtrl")

const express =require('express')
const adminRoutes =express.Router()

adminRoutes.post("/login",loginAdmin)

module.exports=adminRoutes
