const express=require("express");
const router=express.Router();
const OutStatationControllers=require("../../Controllers/CarBooking/OutstationTaxiControllers");

router.post("/createOutstationTaxi",OutStatationControllers.createOutstationTaxi);

router.get("/getOutstatationTaxi",OutStatationControllers.getOutstatationTaxi);

router.put("/updateOutStatationTaxi/:id",OutStatationControllers.updateOutStatationTaxi);

router.delete("/deleteOutStatationTaxi/:id",OutStatationControllers.deleteOutStatationTaxi);

module.exports=router;