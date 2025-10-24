const mongoose=require("mongoose");

const CarBodyTypeSchema=new mongoose.Schema({
bodyType:{
    type:String
}
},{
    timestamps:true
});

const CarBodyType=mongoose.model("CarBodyType",CarBodyTypeSchema);
module.exports=CarBodyType;