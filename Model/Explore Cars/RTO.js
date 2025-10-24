const mongoose=require("mongoose");

const RtoSchema=new mongoose.Schema({
    rto:{
        type:String
    }
},{
    timestamps:true
});

const Rto=mongoose.model("Rto",RtoSchema);
module.exports=Rto;