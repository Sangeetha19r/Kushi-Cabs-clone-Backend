const express=require("express");
const router=express.Router();
const AirportTaxiControllers=require("../../Controllers/CarBooking/AirportTaxiControllers");

router.post("/createAirportTaxi",AirportTaxiControllers.createAirportTaxi);

router.get("/getAirportTaxi",AirportTaxiControllers.getAirportTaxi);

router.put("/updateAirportTaxi/:id",AirportTaxiControllers.updateAirportTaxi);

router.delete("/deleteAirportTaxi/:id",AirportTaxiControllers.deleteAirportTaxi);

module.exports=router;