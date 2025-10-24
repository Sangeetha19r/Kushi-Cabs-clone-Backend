const mongoose=require("mongoose");

const OutstatationTaxiSchema=new mongoose.Schema({
    tripType:{
        type:String
    },
    taxiName:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Taxi'
    },
    seats:{
        type:Number
    },
    farekm:{
        type:Number
    },
    kmDay:{
        type:Number
    },
    fixedkmDay:{
        type:Number
    },
    moreDetails:{
        type:String
    }
},{
    timestamps:true
});

const OutstatationTaxi=mongoose.model("OutstatationTaxi",OutstatationTaxiSchema);
module.exports=OutstatationTaxi;