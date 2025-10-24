const express=require("express");
const router=express.Router();
const carBrandControllers=require("../../Controllers/Explore Cars/CarBrandControllers");

router.post("/createCarBrand",carBrandControllers.createCarBrand);

router.get("/getCarBrand",carBrandControllers.getCarBrand);

router.put("/updateCarBrand/:id",carBrandControllers.updateCarBrand);

router.delete("/deleteCarBrand/:id",carBrandControllers.deleteCarBrand);

module.exports=router;