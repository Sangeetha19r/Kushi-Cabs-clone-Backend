const AirportTaxi=require("../../Model/CarBooking/AirPortTaxi");

exports.createAirportTaxi=async(req,res)=>{
    const{TaxiName,Seats,TotalFare,ExtraAmount,tollOption,FixedKM,moreDetails}=req.body;

try {
    const newAirportTaxi=await AirportTaxi.create({
        TaxiName,Seats,TotalFare,ExtraAmount,tollOption,FixedKM,moreDetails
    });
    if(!newAirportTaxi){
        return res.status(400).json({
            error: "We Cannot add something went wrong",
          });
    }
    res.status(200).json({ newAirportTaxi, status: "Sucess" });
} catch (error) {
    console.log(error);
    return res.status(500).json({error:"API Error"})
}
}


exports.getAirportTaxi=async(req,res)=>{
    try {
        const getAirporttaxi=await AirportTaxi.find({}).populate('TaxiName');
        res.status(201).json({data1:getAirporttaxi});
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Failed to retrive the Airport Taxi  details",
        });
    }
}

exports.getAirportTaxiById = async (req, res) => {
    const id = req.params.id;
    try {
      const getAirportTaxi = await AirportTaxi.findById(id);
      res.status(201).json(this.getAirportTaxi);
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to retrive the  Airport Taxi  details",
      });
    } 
  };

    exports.updateAirportTaxi = async (req, res) => {
    const id = req.params.id;
    const{TaxiName,Seats,TotalFare,ExtraAmount,tollOption,FixedKM,moreDetails}=req.body;
  
    try {
  
      let UpdatedData={};
      if(TaxiName){
        UpdatedData["TaxiName"]=TaxiName;
      }if(Seats){
        UpdatedData["Seats"]=Seats;
      }if(TotalFare){
        UpdatedData["TotalFare"]=TotalFare;
      }if(ExtraAmount){
        UpdatedData["ExtraAmount"]=ExtraAmount;
      }if(tollOption){
        UpdatedData["tollOption"]=tollOption;
      }if(FixedKM){
        UpdatedData["FixedKM"]=FixedKM;
      }if(moreDetails){
        UpdatedData["moreDetails"]=moreDetails;
      }
      
      const updatedAirportTaxi = await AirportTaxi.findByIdAndUpdate(
        {_id :id},
        { $set:UpdatedData  },
        { new: true }
      );
      if (!updatedAirportTaxi) {
        return res.status(400).json({ error: " Airport Taxi  details not found" });
      }
      return res
        .status(201)
        .json({
          sucess: "Airport Taxi Booking Details Updated Successfully",
          updatedAirportTaxi,
        });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: "API Error" });
    }
  };

  exports.deleteAirportTaxi = async (req, res) => {
    const id = req.params.id;
    try {
      let deletedAirportTaxi = await AirportTaxi.findByIdAndDelete(id);
      res.status(201).json({
        deletedAirportTaxi,
        message: "Successfully deleted the Airport Taxi details",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to delete the Airport Taxi details",
        error: error.message,
      });
    }
  }