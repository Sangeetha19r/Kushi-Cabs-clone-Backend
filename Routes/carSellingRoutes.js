const express=require('express');
const router=express.Router();
const carSellingControllers=require('../Controllers/CarSellingEnqueryControllers');

router.post('/createCarSellingEnquery',carSellingControllers.createCarSellingEnquery);

router.get('/getCarSellingEnquery',carSellingControllers.getCarSellingEnquery);

router.delete('/deleteCarSellingEnquery/:id',carSellingControllers.deleteCarSellingEnquery)


module.exports=router;