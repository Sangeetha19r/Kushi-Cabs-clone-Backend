const express=require("express");
const router=express.Router();
const FuelTypeControllers=require("../../Controllers/Explore Cars/FuelTypeControllers");

router.post("/createFuelType",FuelTypeControllers.createFuelType);

router.get("/getFuelType",FuelTypeControllers.getFuelType);

router.put("/updateFuelType/:id",FuelTypeControllers.updateFuelType);

router.delete("/deleteFuelType/:id",FuelTypeControllers.deleteFuelType);

module.exports=router;