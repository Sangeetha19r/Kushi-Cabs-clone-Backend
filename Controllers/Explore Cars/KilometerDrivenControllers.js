const KilometerDriven=require("../../Model/Explore Cars/KilometerDriven");


exports.createKilometerDriven=async(req,res)=>{
    const{kilometer}=req.body;
    try {
        const newKilometerDriven=await KilometerDriven.create({
            kilometer
        });
      
        if(!newKilometerDriven){
            return res.status(400).json({error:"we Cannot add, something went wrong"})
        }
        res.status(200).json({newKilometerDriven,status:"Sucess"});
    } catch (error) {
        console.log(error);
        return res.status(500).json({error:"API Error"})
    }
}

exports.getKilometerDriven=async(req,res)=>{
    try {
        const getKilometerDriven=await KilometerDriven.find({});
        res.status(201).json({data1:getKilometerDriven});
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Failed to retrive the Car kilometer details",
        });
    }
}

exports.getKilometerDrivenById = async (req, res) => {
    const id = req.params.id;
    try {
      const getKilometerDriven = await KilometerDriven.findById(id);
      res.status(201).json(this.getKilometerDriven);
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to retrive the Car kilometer  details",
      });
    } 
  };

    exports.updateKilometerDriven = async (req, res) => {
    const id = req.params.id;
    const{kilometer}=req.body;
  
    try {
  
      let UpdatedData={};
      if(kilometer){
        UpdatedData["kilometer"]=kilometer;
      }
      
      const updatedKilometerDriven = await KilometerDriven.findByIdAndUpdate(
        {_id :id},
        { $set:UpdatedData  },
        { new: true }
      );
      if (!updatedKilometerDriven) {
        return res.status(400).json({ error: " Car Kilometer details not found" });
      }
      return res
        .status(201)
        .json({
          sucess: " Car kilometer Details Updated Successfully",
          updatedKilometerDriven,
        });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: "API Error" });
    }
  };
 
  exports.deleteKilometerDriven = async (req, res) => {
    const id = req.params.id;
    try {
        let deletedKilometerDriven = await KilometerDriven.findByIdAndDelete(id);
       
        
        res.status(201).json({
            deletedKilometerDriven,
            message: "Successfully deleted the Car Kilometer  details",
        });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to delete the Car KilometerDriven details",
        error: error.message,
      });
    }
  }