const mongoose=require('mongoose');

const carSellingEnquerySchema=new mongoose.Schema({
email:{
    type:String
},
phoneNo:{
    type:Number
},
text:{
    type:String
}
},{
    timestamps:true
});

const carSellingEnquery=mongoose.model("carSellingEnquery",carSellingEnquerySchema);
module.exports=carSellingEnquery;