const mongoose=require("mongoose");

const RequestDriverSchema=new mongoose.Schema({
    fullname:{
        type:String
    },
    phoneNumber:{
        type:Number
    },
    emailAdress:{
        type:String
    },
    date:{
        type:Date
    },
    time:{
        type:String
    }
},{
    timestamps:true
});

const RequestDriver=mongoose.model("RequestDriver",RequestDriverSchema);
module.exports=RequestDriver;