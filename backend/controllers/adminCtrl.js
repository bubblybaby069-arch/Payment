const jwt = require('jsonwebtoken');

const ADMIN_EMAIL="admin@example.com"
const ADMIN_PASSWORD="admin123"

// exports.adminlogin=async(req,res)=>{
//     const{email,password}=req.body;
//     if(email===ADMIN_EMAIL && password===ADMIN_PASSWORD){
//         return res.status(400).json({
//             message:"invalid admin credentails",
//     })
//     }
// }
exports.loginAdmin = async (req, res) => {
    const { email, password } = req.body;
    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
        return res.status(400).json({
            message: "invalid admin credentails",
        });
    }
    const token = jwt.sign({ email: ADMIN_EMAIL},
        "Villan",
        { expiresIn: "24h" }
    )
    return res.status(200).json({
        message: "admin logged in successfully",
        token,
    })
}