const LocalTaxi=require("../../Model/CarBooking/LocalTaxi");

exports.createLocalTaxi=async(req,res)=>{
    const{taxiName,seats,farekm,toatlHours,extraAmountPerKm,extraAmountPerHours,termsAndConditions,selectHour}=req.body;

    try {
        const newLocalTaxi=await LocalTaxi.create({
          taxiName,seats,farekm,toatlHours,extraAmountPerKm,extraAmountPerHours,termsAndConditions,selectHour
        });
        if(!newLocalTaxi){
            return res.status(400).json({error:"We Cannot add, Something went Wrong"})
        }
        res.status(200).json({newLocalTaxi,status:"Success"})
    } catch (error) {
        console.log(error);
       return res.status(500).json({error:"API Error"}) 
    }
};

exports.getLocalTaxi=async(req,res)=>{
    try {
       const getLocalTaxi=await  LocalTaxi.find({}).populate('taxiName');
       res.status(201).json({data1:getLocalTaxi})
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Failed to retrive the Local taxi details"})
    }
};

exports.getLocalTaxiById=async(req,res)=>{
    const id=req.params.id;
    try {
        const getLocalTaxi=await LocalTaxi.findById(id);
        res.status(201).json({getLocalTaxi});
    } catch (error) {
        console.log(error);
      res.status(500).json({
        message: "Failed to retrive the  Local Taxi  details",
      });
    }
}

exports.updateLocalTaxi = async (req, res) => {
    const id = req.params.id;
    const{taxiName,seats,farekm,toatlHours,extraAmountPerKm,extraAmountPerHours,termsAndConditions,selectHour}=req.body;
  
    try {
  
      let UpdatedData={};
      if(taxiName){
        UpdatedData["taxiName"]=taxiName;
      }if(seats){
        UpdatedData["seats"]=seats;
      }if(farekm){
        UpdatedData["farekm"]=farekm;
      }if(toatlHours){
        UpdatedData["toatlHours"]=toatlHours;
      }if(extraAmountPerKm){
        UpdatedData["extraAmountPerKm"]=extraAmountPerKm;
      }if(termsAndConditions){
        UpdatedData["termsAndConditions"]=termsAndConditions;
      }if(selectHour){
        UpdatedData["selectHour"]=selectHour;
      }
      if(extraAmountPerHours){
        UpdatedData["extraAmountPerHours"]=extraAmountPerHours;
      }
      
      
      const updatedLocalTaxi = await LocalTaxi.findByIdAndUpdate(
        {_id :id},
        { $set:UpdatedData  },
        { new: true }
      );
      if (!updatedLocalTaxi) {
        return res.status(400).json({ error: " Local Taxi  details not found" });
      }
      return res
        .status(201)
        .json({
          sucess: "Local Taxi  Details Updated Successfully",
          updatedLocalTaxi,
        });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: "API Error" });
    }
  };

  exports.deleteLocalTaxi = async (req, res) => {
    const id = req.params.id;
    try {
      let deletedLocalTaxi = await LocalTaxi.findByIdAndDelete(id);
      res.status(201).json({
        deletedLocalTaxi,
        message: "Successfully deleted the Local Taxi details",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to delete the Local Taxi details",
        error: error.message,
      });
    }
  }