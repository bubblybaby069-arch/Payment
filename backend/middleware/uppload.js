const multer=require('multer');
const path=require('path');

const storage=multer.diskStorage({
    destination:"uploads/",
    filename:(req,file,cb)=>{
        cb(null,Date.now()+path.extname(file.originalname));

    }
})
const upload=multer({storage,fileFilter:(req,file,cb)=>{
    const allowed =['image/jpeg','image/jpg','image/png','image/webp'];
    //aalowed.inculdes()returns type if img is valid else returns error
    //cb(null,true) means accept file
    //cb(new Error('Invalid file type')) means reject file
    allowed.includes(file.mimetype)?cb(null,true):cb(new Error('only img files are allowed',false));
}



});
module.exports=upload;