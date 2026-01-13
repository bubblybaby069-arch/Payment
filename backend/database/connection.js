 const  mongoose =require( 'mongoose');
 
const ConnectDB = async () => {
try {
    mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected successfully!');
} catch (error) {
    console.error('MongoDB connection failed:', error);
}
} 
module.exports = ConnectDB;
 