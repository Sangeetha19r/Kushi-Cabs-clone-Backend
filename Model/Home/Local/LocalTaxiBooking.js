const mongoose=require("mongoose");

const LocalTaxiBookingSchema=new mongoose.Schema({
    rentHour:{
        type:String
    },
    pickupDate:{
        type:Date
    },
    pickupTime:{
        type:String
    },
    customerName:{
        type:String
    },
    mobileNumber:{
        type:Number
    },
    email:{
        type:String
    },
    location:{
        type:String
    }
},{
    timestamps:true
});

const LocalTaxiBooking=mongoose.model("LocalTaxiBooking",LocalTaxiBookingSchema);
module.exports=LocalTaxiBooking;