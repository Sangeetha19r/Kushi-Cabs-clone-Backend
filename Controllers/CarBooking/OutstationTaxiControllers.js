const OutStatationTaxi=require("../../Model/CarBooking/OutStationTaxi");

exports.createOutstationTaxi=async(req,res)=>{
    const{taxiName,seats,farekm,kmDay,fixedkmDay,moreDetails,tripType}=req.body;

    try {
        const newOutstationTaxi=await OutStatationTaxi.create({
            taxiName,seats,farekm,kmDay,fixedkmDay,moreDetails,tripType  
        });
        if(!newOutstationTaxi){
            return res.status(400).json({error:"We Cannot add, Something went Wrong"})
        }
        res.status(200).json({newOutstationTaxi,status:"Success"})
    } catch (error) {
        console.log(error);
       return res.status(500).json({error:"API Error"}) 
    }
};

exports.getOutstatationTaxi=async(req,res)=>{
    try {
       const getOutstationtaxi=await  OutStatationTaxi.find({}).populate('taxiName');
       res.status(201).json({data1:getOutstationtaxi})
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Failed to retrive the Out statation taxi details"})
    }
};

exports.getOutStationTaxiById=async(req,res)=>{
    const id=req.params.id;
    try {
        const getOutstationTaxi=await OutStatationTaxi.findById(id);
        res.status(201).json({getOutstationTaxi});
    } catch (error) {
        console.log(error);
      res.status(500).json({
        message: "Failed to retrive the  OutStation Taxi  details",
      });
    }
}

exports.updateOutStatationTaxi = async (req, res) => {
    const id = req.params.id;
    const{taxiName,seats,farekm,kmDay,fixedkmDay,moreDetails,tripType}=req.body;
  
    try {
  
      let UpdatedData={};
      if(taxiName){
        UpdatedData["taxiName"]=taxiName;
      }if(seats){
        UpdatedData["seats"]=seats;
      }if(farekm){
        UpdatedData["farekm"]=farekm;
      }if(kmDay){
        UpdatedData["kmDay"]=kmDay;
      }if(fixedkmDay){
        UpdatedData["fixedkmDay"]=fixedkmDay;
      }if(moreDetails){
        UpdatedData["moreDetails"]=moreDetails;
      }if(tripType){
        UpdatedData["tripType"]=tripType;
      }
      
      const updatedOutStatationTaxi = await OutStatationTaxi.findByIdAndUpdate(
        {_id :id},
        { $set:UpdatedData  },
        { new: true }
      );
      if (!updatedOutStatationTaxi) {
        return res.status(400).json({ error: " OutStatation Taxi  details not found" });
      }
      return res
        .status(201)
        .json({
          sucess: "OutStatation Taxi  Details Updated Successfully",
          updatedOutStatationTaxi,
        });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: "API Error" });
    }
  };

  exports.deleteOutStatationTaxi = async (req, res) => {
    const id = req.params.id;
    try {
      let deletedOutStatationTaxi = await OutStatationTaxi.findByIdAndDelete(id);
      res.status(201).json({
        deletedOutStatationTaxi,
        message: "Successfully deleted the OutStatation Taxi details",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to delete the OutStatation Taxi details",
        error: error.message,
      });
    }
  }