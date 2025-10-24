const mongoose=require("mongoose");

const FuelTypeSchema=new mongoose.Schema({
    fuelType:{
        type:String
    }
},
{
    timestamps:true
});

const FuelType=mongoose.model("FuelType",FuelTypeSchema);
module.exports=FuelType;