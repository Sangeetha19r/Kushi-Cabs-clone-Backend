const express=require("express");
const router=express.Router();
const OneWayControllers=require("../../../Controllers/Home/OutStation/OneWayControllers");

router.post("/createOneWay",OneWayControllers.createOneWay);

router.get("/getOneWay",OneWayControllers.getOneWay);

// router.put("/updateOneWay",OneWayControllers.updateOneWay);

router.delete("/deleteOneWay/:id",OneWayControllers.deleteOneWay);

module.exports=router;



