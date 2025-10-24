const CarYear=require("../../Model/Explore Cars/CarYear");


exports.createCarYear=async(req,res)=>{
    const{year}=req.body;
    try {
        const newCarYear=await CarYear.create({
            year
        });
        
        if(!newCarYear){
            return res.status(400).json({error:"we Cannot add, something went wrong"})
        }
        res.status(200).json({newCarYear,status:"Sucess"});
    } catch (error) {
        console.log(error);
        return res.status(500).json({error:"API Error"})
    }
}

exports.getCarYear=async(req,res)=>{
    try {
        const getCarYear=await CarYear.find({});
        res.status(201).json({data1:getCarYear});
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Failed to retrive the Car Year details",
        });
    }
}

exports.getCarYearById = async (req, res) => {
    const id = req.params.id;
    try {
      const getCarYear = await CarYear.findById(id);
      res.status(201).json(this.getCarYear);
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to retrive the Car Year  details",
      });
    } 
  };

    exports.updateCarYear = async (req, res) => {
    const id = req.params.id;
    const{year}=req.body;
  
    try {
  
      let UpdatedData={};
      if(year){
        UpdatedData["year"]=year;
      }
      
      const updatedCarYear = await CarYear.findByIdAndUpdate(
        {_id :id},
        { $set:UpdatedData  },
        { new: true }
      );
      if (!updatedCarYear) {
        return res.status(400).json({ error: " Car Year details not found" });
      } 
      return res
        .status(201)
        .json({
          sucess: " Car year Details Updated Successfully",
          updatedCarYear,
        });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: "API Error" });
    }
  };
 
  exports.deleteCarYear = async (req, res) => {
    const id = req.params.id;
    try {
      let deletedCarYear = await CarYear.findByIdAndDelete(id);
      res.status(201).json({
        deletedCarYear,
        message: "Successfully deleted the Car year details",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to delete the Car Year details",
        error: error.message,
      });
    }
  }