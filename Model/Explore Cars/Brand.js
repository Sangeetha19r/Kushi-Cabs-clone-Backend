const mongoose=require("mongoose");

const CarBrandSchema=new mongoose.Schema({
    BrandName:{
        type:String
    }
},{
    timestamps:true
});

const CarBrand=mongoose.model("CarBrand",CarBrandSchema);
module.exports=CarBrand;