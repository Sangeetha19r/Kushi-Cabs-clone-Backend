const express=require("express");
const router=express.Router();
const TaxiController=require("../../Controllers/CarBooking/TaxiControllers");
const multer = require("multer");


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
         cb(null, "Public/Taxi");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({storage:storage});

router.post("/createTaxi",upload.any(),TaxiController.createTaxi);

router.get("/getTaxi",TaxiController.getTaxi);

router.put("/updateTaxi/:id",upload.any(),TaxiController.updateTaxi);

router.delete("/deleteTaxi/:id",TaxiController.deleteTaxi);

module.exports=router;