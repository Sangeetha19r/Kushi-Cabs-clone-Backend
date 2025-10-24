const Taxi=require("../../Model/CarBooking/Taxi");

exports.createTaxi=async(req,res)=>{
    const{taxiName}=req.body;
    let taxiImage;
    try {
        if(req.files && req.files.length>0){
            req.files.forEach((file)=>{
                if(file.fieldname==="taxiImage"){
                    taxiImage=file.filename;
                }
            });
        }

        const newcreateTaxi=await Taxi.create({
            taxiName,taxiImage     
        })
        if(!newcreateTaxi){
            return res.status(400).json({error:"we cannot add something went wrong!"})
        }
        res.status(200).json({
            newcreateTaxi,
          status:"Sucess"   
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({error:"API Error"})
        
    }
}

exports.getTaxi = async (req, res) => {
    try {
      const getTaxi = await Taxi.find({});
      res.status(201).json({data1:getTaxi});
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to retrive the Taxi details",
      });
    }
  };

  exports.getTaxiById = async (req, res) => {
    const id = req.params.id;
    try {
      const getTaxi = await Taxi.findById(id);
      res.status(201).json(getTaxi);
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to retrive the Taxi details",
      });
    } 
  };

  exports.updateTaxi = async (req, res) => {
    const id = req.params.id;
    const{taxiName}=req.body;
    let taxiImage;
    if (req.files && req.files.length > 0) {
      req.files.forEach((file) => {
        if (file.fieldname === "taxiImage") {
            taxiImage = file.filename;
        }
      });
    }
  
    try {
  
      let UpdatedData={};
      if(taxiImage){
        UpdatedData["taxiImage"]=taxiImage;
      }if(taxiName){
        UpdatedData["taxiName"]=taxiName;
      }
      
      const updatedTaxi = await Taxi.findByIdAndUpdate(
        {_id :id},
        { $set:UpdatedData  },
        { new: true }
      );
      if (!updatedTaxi) {
        return res.status(400).json({ error: "Taxi details not found" });
      }
      return res
        .status(201)
        .json({
          sucess: "Taxi Details Updated Successfully",
          updatedTaxi,
        });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: "API Error" });
    }
  };

    
exports.deleteTaxi = async (req, res) => {
    const id = req.params.id;
    try {
      let deletedTaxi= await Taxi.findByIdAndDelete(id);
      res.status(201).json({
        deletedTaxi,
        message: "Successfully deleted the Taxi details",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to delete the Taxi details",
        error: error.message,
      });
    }
  };
  