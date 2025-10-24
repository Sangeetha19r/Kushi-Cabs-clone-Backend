const mongoose=require("mongoose");

const TransmissionTypeSchema=new mongoose.Schema({
    transmissiontype:{
        type:String
    }
},{
    timestamps:true
});

const TransmissionType=mongoose.model("TransmissionType",TransmissionTypeSchema);
module.exports=TransmissionType;