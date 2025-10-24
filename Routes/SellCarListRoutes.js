const express = require("express");
const router = express.Router();
const soldCarListControllers = require("../Controllers/SellCarListControllers");
const multer = require("multer");


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
         cb(null, "Public/CarImages");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({storage:storage});


router.post("/createSellCarList",  soldCarListControllers.createSellCarList);
router.put("/uploadCarimages",upload.any(),soldCarListControllers.uploadCarimages);
router.put("/deleteCarimages",soldCarListControllers.deleteCarimages)

router.get("/getsellCarList", soldCarListControllers.getsellCarList);
router.get("/getsellCarListById/:id", soldCarListControllers.getsellCarListById);

router.put("/updatesellCarList/:id", soldCarListControllers.updatesellCarList);
router.delete("/deletesellCarList/:id", soldCarListControllers.deletesellCarList);
router.put("/editCarimages",upload.any(),soldCarListControllers.editCarimages)


module.exports = router;
