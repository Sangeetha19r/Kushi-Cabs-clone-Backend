
const mongoose=require("mongoose");

const KiloMeterDrivenSchema=new mongoose.Schema({
    kilometer:{
        type:String
    }
},{
    timestamps:true
});

const KilometerDriven=mongoose.model("KilometerDriven",KiloMeterDrivenSchema);
module.exports=KilometerDriven;