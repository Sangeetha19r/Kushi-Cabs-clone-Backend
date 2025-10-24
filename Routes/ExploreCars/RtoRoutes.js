const express=require("express");
const router=express.Router();
const RtoControllers=require("../../Controllers/Explore Cars/RtoControllers");


router.post("/createRto",RtoControllers.createRto);

router.get("/getRto",RtoControllers.getRto);

router.put("/updateRto/:id",RtoControllers.updateRto);

router.delete("/deleteRto/:id",RtoControllers.deleteRto);

module.exports=router;