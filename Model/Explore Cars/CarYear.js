const mongoose=require("mongoose");

const CarYearSchema=new mongoose.Schema({
    year:{
        type:Date
    }
},{
    timestamps:true
});

const CarYear=mongoose.model("CarYear",CarYearSchema);
module.exports=CarYear;