const express=require("express");
const router=express.Router();
const RoundWayBookingControllers=require("../../../Controllers/Home/OutStation/RoundTripBookingControllers");

router.post("/createRoundTripBooking",RoundWayBookingControllers.createRoundTripBooking);

router.get("/getRoundTripBooking",RoundWayBookingControllers.getRoundTripBooking);

router.delete("/deleteRoundTripBooking/:id",RoundWayBookingControllers.deleteRoundTripBooking);

module.exports=router;