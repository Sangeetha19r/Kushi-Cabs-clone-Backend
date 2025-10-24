const RequestDriver=require('../Model/RequestADriver');


exports.createRequetDriver=async(req,res)=>{
    const{fullname,phoneNumber,emailAdress,date,time}=req.body;
    try {
        const newRequestDriver=await RequestDriver.create({
            fullname,phoneNumber,emailAdress,date,time 
        });
        if(!newRequestDriver){
            return res.status(400).json({error:"something went wrong, we cannot add"})
        }
        res.status(201).json({newRequestDriver,status:"Success"});
    } catch (error) {
        console.log(error);
        res.status(500).json({error:"API Error"})
    }
};

exports.getRequestDriver = async (req, res) => {
    try {
      const getRequestDriver = await RequestDriver.find({});
      res.status(201).json({
        data1: getRequestDriver,
        success: "Request drivers retrieved successfully"
      });      
    } catch (error) {
      console.log(error);
      res.status(500).json({
        error: "Failed to retrieve the Request Driver details.",
      });
    }
  };

  exports.deleteRequestDriver = async (req, res) => {
    const id = req.params.id;
    try {
      let deletedRequestDriver= await RequestDriver.findByIdAndDelete(id);
      res.status(201).json({
        deletedRequestDriver,
        message: "Successfully deleted the Request Driver details",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to delete the Request Driver details",
        error: error.message,
      });
    }
  };