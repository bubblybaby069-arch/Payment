require('dotenv').config(); 
const express = require ('express')
 const ConnectDB = require('./database/connection');
 const productroutes = require('./routes/productroutes');
 const paymentroutes = require('./routes/paymentroutes');
 const cartroutes = require('./routes/cartroutes');
 const adminRoutes = require('./routes/adminroutes')
 const cors = require('cors');
 
      const app =express()
const PORT = process.env.PORT
 

app.use(cors());
app.use(express.json())

app.use('/uploads',express.static('uploads'))
 app.use('/api/products',productroutes);
 app.use('/api/payment',paymentroutes);
 app.use('/api/cart',cartroutes);
 app.use('/api/admin',adminRoutes);
 ConnectDB();
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
