const express=require("express");
const router=express.Router();
const requestDriverControllers=require('../Controllers/requestDriverControllers');


router.post("/createRequetDriver",requestDriverControllers.createRequetDriver);

router.get("/getRequestDriver",requestDriverControllers.getRequestDriver);

router.delete("/deleteRequestDriver/:id",requestDriverControllers.deleteRequestDriver);

module.exports=router;