const mongoose = require("mongoose");
const FuelType = require("./Explore Cars/FuelType");

const sellCarListSchema = new mongoose.Schema(
  {
    CarPrice:{
      type:String
    },
    carBrand: {
      type:String
    },
    carYear: {
        type:String
    },
    kilometersDriven: {
        type:String
    },
    FuelType: {
        type:String
    },
    bodyType: {
        type: String
    },
    transmission: {
        type: String
    },
    seat: {
        type: String
    },
    rto: {
        type:String
    },
    location: {
      type: String,
    },
    ownerDetails: {
      type: String,
    },
    moreDetails: {
      type: String,
    },
    carImage:[{
        carImages:{
            type:String
        }
    }],
  },
  {
    timestamps: true,
  }
);

const sellCarList = mongoose.model("sellCarList", sellCarListSchema);
module.exports = sellCarList;
