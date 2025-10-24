const mongoose=require("mongoose");

const carSeatTypeSchema=new mongoose.Schema({
    seatType:{
        type:String
    }
},{
    timestamps:true
});

const carSeatType=mongoose.model("carSeatType",carSeatTypeSchema);
module.exports=carSeatType;