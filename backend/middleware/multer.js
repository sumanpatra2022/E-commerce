import multer from "multer";


const storage=multer.diskStorage({
    filename:function(req,file,callback){
        callback(null,file.originalname)
    }
})

const upload=multer({storage});

export default upload




// import multer from "multer";
// import path from "path";

// const storage = multer.diskStorage({
//   destination: function (req, file, callback) {
//     callback(null, path.resolve("uploads")); // points to your new folder
//   },
//   filename: function (req, file, callback) {
//     callback(null, file.originalname); // or customize with timestamp
//   },
// });

// const upload = multer({ storage });

// export default upload;
