const express=require("express");
const router=express.Router();
const carYearControllers=require("../../Controllers/Explore Cars/CarYearControllers");

router.post("/createCarYear",carYearControllers.createCarYear);

router.get("/getCarYear",carYearControllers.getCarYear);

router.put("/updateCarYear/:id",carYearControllers.updateCarYear);

router.delete("/deleteCarYear/:id",carYearControllers.deleteCarYear);

module.exports=router;