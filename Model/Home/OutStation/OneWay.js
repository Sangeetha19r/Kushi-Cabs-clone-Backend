const mongoose=require("mongoose");

const OneWayBookingSchema=new mongoose.Schema({
    selectSource:{
        type:String
    },
    selectDestination:{
        type:String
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

const OneWayBooking=mongoose.model("OneWayBooking",OneWayBookingSchema);
module.exports=OneWayBooking;



