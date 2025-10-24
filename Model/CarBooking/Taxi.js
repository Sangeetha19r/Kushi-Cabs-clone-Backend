const mongoose=require("mongoose");

const TaxiSchema=new mongoose.Schema({
    taxiName:{
       type:String
    },
    taxiImage:{
        type:String
    }
},{
    timestamps:true
});

const Taxi=mongoose.model("Taxi",TaxiSchema);
module.exports=Taxi;