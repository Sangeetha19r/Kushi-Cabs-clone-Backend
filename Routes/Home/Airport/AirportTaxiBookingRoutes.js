const express=require("express");
const router=express.Router();
const AirporttaxiBookingControllers=require("../../../Controllers/Home/AirportTaxiBooking/AirportTaxiBookingControllers");

router.post("/createAirportTaxiBooking",AirporttaxiBookingControllers.createAirportTaxiBooking);

router.get("/getAirportBookingTaxi",AirporttaxiBookingControllers.getAirportBookingTaxi);

router.delete("/deleteAirportTaxiBooking/:id",AirporttaxiBookingControllers.deleteAirportTaxiBooking);

module.exports=router;