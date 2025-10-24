const express=require("express");
const router=express.Router();
const TransmissionTypeControllers=require("../../Controllers/Explore Cars/TransmissionTypeControllers");

router.post("/createTransmissionType",TransmissionTypeControllers.createTransmissionType);

router.get("/getTransmissionType",TransmissionTypeControllers.getTransmissionType);

router.put("/updateTransmissionType/:id",TransmissionTypeControllers.updateTransmissionType);

router.delete("/deleteTransmissionType/:id",TransmissionTypeControllers.deleteTransmissionType);

module.exports=router;