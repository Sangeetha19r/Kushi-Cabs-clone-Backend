const mongoose=require("mongoose");

const AirPorttaxiSchema=new mongoose.Schema({
    TaxiName:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'Taxi'
    },
    Seats:{
        type:Number
    },
    TotalFare:{
        type:Number
    },
    ExtraAmount:{
        type:Number
    },
    tollOption:{
        type:String
    },
    FixedKM:{
        type:Number
    },
    moreDetails:{
        type:String
    }
},{
    timestamps:true
});


const AirportTaxi=mongoose.model("AirportTaxi",AirPorttaxiSchema);
module.exports=AirportTaxi;