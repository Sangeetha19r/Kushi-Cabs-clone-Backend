const express=require("express");
const router=express.Router();
const CarBodytypeControllers=require("../../Controllers/Explore Cars/CarBodyTypeControllers");

router.post("/createCarBodyType",CarBodytypeControllers.createCarBodyType);

router.get("/getCarBodyType",CarBodytypeControllers.getCarBodyType);

router.put("/updateCarBodyType/:id",CarBodytypeControllers.updateCarBodyType);

router.delete("/deleteCarBodyType/:id",CarBodytypeControllers.deleteCarBodyType);

module.exports=router;