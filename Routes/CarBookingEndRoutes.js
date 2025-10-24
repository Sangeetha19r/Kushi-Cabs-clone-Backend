const express=require('express');
const router=express.Router();
const CarBookingEndControllers=require('../Controllers/CarBookingControllers');


router.post("/createCarBookingEnd",CarBookingEndControllers.createCarBookingEnd);

router.get("/getCarBookingEnd",CarBookingEndControllers.getCarBookingEnd);

router.delete("/deleteCarBookingEnd/:id",CarBookingEndControllers.deleteCarBookingEnd);

module.exports=router;