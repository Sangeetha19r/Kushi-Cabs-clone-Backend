const mongoose=require("mongoose");

const roundTripSchema=new mongoose.Schema({
    selectSource:{
        type:String
    },
    selectDestination:{
        type:String
    },
    returnTime:{
        type:String
    },
    returnDate:{
        type:Date
    },
    pickupDate:{
        type:Date
    },
    PickupTime:{
        type: String,  
    },
    customerName:{
        type:String
    },
    mobileNo:{
        type:Number
    },
    email:{
        type:String
    },
    location:{
        type:String
    }
},
{
    timestamps:true
});

const RoundTripBooking=mongoose.model("RoundTripBooking",roundTripSchema);

module.exports=RoundTripBooking;