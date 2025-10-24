const Rto=require("../../Model/Explore Cars/RTO");

exports.createRto=async(req,res)=>{
    const{rto}=req.body;
    try {
        const newRto=await Rto.create({
            rto
        });
        
        if(!newRto){
            return res.status(400).json({error:"we Cannot add, something went wrong"})
        }
        res.status(200).json({newRto,status:"Sucess"});
    } catch (error) {
        console.log(error);
        return res.status(500).json({error:"API Error"})
    }
}

exports.getRto=async(req,res)=>{
    try {
        const getRto=await Rto.find({});
        res.status(201).json({data1:getRto});
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Failed to retrive the RTO details",
        });
    }
}

exports.getRtoById = async (req, res) => {
    const id = req.params.id;
    try {
      const getRto = await Rto.findById(id);
      res.status(201).json(this.getTransmissionType);
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to retrive the RTO details",
      });
    } 
  };

    exports.updateRto = async (req, res) => {
    const id = req.params.id;
    const{rto}=req.body;
  
    try {
  
      let UpdatedData={};
      if(rto){
        UpdatedData["rto"]=rto;
      }
      
      const updatedRto = await Rto.findByIdAndUpdate(
        {_id :id},
        { $set:UpdatedData  },
        { new: true }
      );
      
      if (!updatedRto) {
        return res.status(400).json({ error: "RTO details not found" });
      }
      return res
        .status(201)
        .json({
          sucess: "RTO Details Updated Successfully",
          updatedRto,
        });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: "API Error" });
    }
  };
 
  exports.deleteRto = async (req, res) => {
    const id = req.params.id;
    try {
        let deletedRto = await Rto.findByIdAndDelete(id);
        
        
        res.status(201).json({
            deletedRto,
            message: "Successfully deleted the RTO  details",
        });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to delete the RTO details",
        error: error.message,
      });
    }
  }