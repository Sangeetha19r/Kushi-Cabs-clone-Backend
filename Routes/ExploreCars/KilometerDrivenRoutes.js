const express=require("express");
const router=express.Router();
const kilometerDrivenControllers=require("../../Controllers/Explore Cars/KilometerDrivenControllers");

router.post("/createKilometerDriven",kilometerDrivenControllers.createKilometerDriven);

router.get("/getKilometerDriven",kilometerDrivenControllers.getKilometerDriven);

router.put("/updateKilometerDriven/:id",kilometerDrivenControllers.updateKilometerDriven);

router.delete("/deleteKilometerDriven/:id",kilometerDrivenControllers.deleteKilometerDriven);

module.exports=router;