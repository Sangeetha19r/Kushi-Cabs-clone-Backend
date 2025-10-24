const mongoose=require("mongoose");

const AirportTaxiBookingSchema=new mongoose.Schema({

    airportPickDrop:{
        type:String
    },
    enterPickDropLocation:{
        type:String
    },
    kempeGowdaAirport:{
        type:String
    },
    pickupDate:{
        type:Date
    },
    pickupTime:{
        type:String
    },
   location:{
        type:String 
   },
    customerName:{
        type:String
    },
    mobileNo:{
        type:Number
    },
    email:{
        type:String
    }
},
{
    timestamps:true
});

const AirportTaxiBooking=mongoose.model("AirportTaxiBooking",AirportTaxiBookingSchema);
module.exports=AirportTaxiBooking;