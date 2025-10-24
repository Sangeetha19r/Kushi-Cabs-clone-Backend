const mongoose=require('mongoose');

const DataCollectionSchema=new mongoose.Schema({
    enterFromCity:{
        type:String
    },
    enterToCity:{
        type:String
    },
    pickupDate:{
        type:String
    },
    pickUpTime:{
        type:String
    },
    returnDate:{
        type:String
    },
    returnTime:{
        type:String
    },
    selectType:{
        type:String
    },
    airportPickDrop:{
        type:String
    },
    enterPickDropLocation:{
        type:String
    },
    Airport:{
        type:String
    },
    pickUpDate:{
        type:String
    },
    pickUptime:{
        type:String
    },
    selectedPackage:{
        type:String
    },
    date:{
        type:String
    },
    time:{
        type:String
    },
    outStationTaxiId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'OutstatationTaxi'
    },
    localTaxiId:{
         type:mongoose.Schema.Types.ObjectId,
        ref:'LocalTaxi'
    },
    airportTaxiId:{
         type:mongoose.Schema.Types.ObjectId,
        ref:'AirportTaxi'
    }
    
},{
    timestamps:true
});

const DataCollection=mongoose.model("DataCollection",DataCollectionSchema);
module.exports=DataCollection;