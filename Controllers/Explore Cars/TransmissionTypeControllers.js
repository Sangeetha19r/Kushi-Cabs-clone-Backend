const TransmissionType=require("../../Model/Explore Cars/Transmission");



exports.createTransmissionType=async(req,res)=>{
    const{transmissiontype}=req.body;
    try {
        const newTransmissionType=await TransmissionType.create({
            transmissiontype
        });
        
        if(!newTransmissionType){
            return res.status(400).json({error:"we Cannot add, something went wrong"})
        }
        res.status(200).json({newTransmissionType,status:"Sucess"});
    } catch (error) {
        console.log(error);
        return res.status(500).json({error:"API Error"})
    }
}

exports.getTransmissionType=async(req,res)=>{
    try {
        const getTransmissionType=await TransmissionType.find({});
        res.status(201).json({data1:getTransmissionType});
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Failed to retrive the Car Transmission Type details",
        });
    }
}

exports.getTransmissionTypeById = async (req, res) => {
    const id = req.params.id;
    try {
      const getTransmissionType = await TransmissionType.findById(id);
      res.status(201).json(this.getTransmissionType);
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to retrive the Car Transmission Type details",
      });
    } 
  };

    exports.updateTransmissionType = async (req, res) => {
    const id = req.params.id;
    const{transmissiontype}=req.body;
  
    try {
  
      let UpdatedData={};
      if(transmissiontype){
        UpdatedData["transmissiontype"]=transmissiontype;
      }
      
      const updatedTransmissionType = await TransmissionType.findByIdAndUpdate(
        {_id :id},
        { $set:UpdatedData  },
        { new: true }
      );
      
      if (!updatedTransmissionType) {
        return res.status(400).json({ error: " Car Transmission Type details not found" });
      }
      return res
        .status(201)
        .json({
          sucess: " Car Transmission Type Details Updated Successfully",
          updatedTransmissionType,
        });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: "API Error" });
    }
  };
 
  exports.deleteTransmissionType = async (req, res) => {
    const id = req.params.id;
    try {
        let deletedTransmissionType = await TransmissionType.findByIdAndDelete(id);
      
        
        res.status(201).json({
            deletedTransmissionType,
            message: "Successfully deleted the Car Transmission Type  details",
        });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to delete the Car Transmission Type details",
        error: error.message,
      });
    }
  }