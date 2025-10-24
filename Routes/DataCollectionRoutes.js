const express=require('express');
const router=express.Router();
const DataCollectionControllers=require('../Controllers/DataCollectionControlllers');

router.post("/createDataCollection",DataCollectionControllers.createDataCollection);

router.get('/getDataCollection',DataCollectionControllers.getDataCollection);


module.exports=router;