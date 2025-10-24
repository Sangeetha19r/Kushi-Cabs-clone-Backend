const express=require("express");
const router=express.Router();
const LocalTaxiControllers=require("../../Controllers/CarBooking/localTaxiControllers");


router.post("/createLocalTaxi",LocalTaxiControllers.createLocalTaxi);

router.get("/getLocalTaxi",LocalTaxiControllers.getLocalTaxi);

router.put("/updateLocalTaxi/:id",LocalTaxiControllers.updateLocalTaxi);

router.delete("/deleteLocalTaxi/:id",LocalTaxiControllers.deleteLocalTaxi);

module.exports=router;