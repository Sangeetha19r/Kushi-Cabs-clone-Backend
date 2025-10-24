const mongoose=require("mongoose");

const LocalTaxiSchema=new mongoose.Schema({
    selectHour:{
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
    toatlHours:{
        type:Number
    },
   extraAmountPerKm:{
        type:Number
    },
    extraAmountPerHours:{
        type:Number
    },
    termsAndConditions:{
        type:String
    }
},{
    timestamps:true
});

const LocalTaxi=mongoose.model("LocalTaxi",LocalTaxiSchema);
module.exports=LocalTaxi;