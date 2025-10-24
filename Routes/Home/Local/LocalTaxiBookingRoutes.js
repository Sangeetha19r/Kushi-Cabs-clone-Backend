const express=require("express");
const router=express.Router();
const LocalTaxiBookingControllers=require("../../../Controllers/Home/Local/LocalTaxiBookingControllers");

router.post("/createLocalTaxiBooking",LocalTaxiBookingControllers.createLocalTaxiBooking);

router.get("/getLocalTaxiBooking",LocalTaxiBookingControllers.getLocalTaxiBooking);

router.delete("/deleteLocalTaxiBooking/:id",LocalTaxiBookingControllers.deleteLocalTaxiBooking);

module.exports=router;