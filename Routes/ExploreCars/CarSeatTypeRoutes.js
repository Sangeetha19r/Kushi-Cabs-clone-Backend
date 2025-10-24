const express=require("express");
const router=express.Router();
const carSeatTypeControllers=require("../../Controllers/Explore Cars/CarSeatTypeControllers");

router.post("/createCarSeatType",carSeatTypeControllers.createCarSeatType);

router.get("/getCarSeatType",carSeatTypeControllers.getCarSeatType);

router.put("/updatecarSeatType/:id",carSeatTypeControllers.updatecarSeatType);

router.delete("/deleteCarSeartype/:id",carSeatTypeControllers.deleteCarSeartype);

module.exports=router;