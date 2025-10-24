const CarBrand=require("../../Model/Explore Cars/Brand");


exports.createCarBrand=async(req,res)=>{
    const{BrandName}=req.body;
    try {
        const newCarBrand=await CarBrand.create({
            BrandName
        });
        
        if(!newCarBrand){
            return res.status(400).json({error:"we Cannot add, something went wrong"})
        }
        res.status(200).json({newCarBrand,status:"Sucess"});
    } catch (error) {
        console.log(error);
        return res.status(500).json({error:"API Error"})
    }
}

exports.getCarBrand=async(req,res)=>{
    try {
        const getCarBrand=await CarBrand.find({});
        res.status(201).json({data1:getCarBrand});
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Failed to retrive the Car Brand  details",
        });
    }
}

exports.getCarBrandById = async (req, res) => {
    const id = req.params.id;
    try {
      const getCarBrand = await CarBrand.findById(id);
      res.status(201).json(this.getCarBrand);
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to retrive the Car Brand  details",
      });
    } 
  };

    exports.updateCarBrand = async (req, res) => {
    const id = req.params.id;
    const{BrandName}=req.body;
  
    try {
  
      let UpdatedData={};
      if(BrandName){
        UpdatedData["BrandName"]=BrandName;
      }
      
      const updatedCarBrand = await CarBrand.findByIdAndUpdate(
        {_id :id},
        { $set:UpdatedData  },
        { new: true }
      );
      if (!updatedCarBrand) {
        return res.status(400).json({ error: " Car Brand details not found" });
      }
      return res
        .status(201)
        .json({
          sucess: " Car Brand Details Updated Successfully",
          updatedCarBrand,
        });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: "API Error" });
    }
  };
 
  exports.deleteCarBrand = async (req, res) => {
    const id = req.params.id;
    try {
      let deletedCarBrand = await CarBrand.findByIdAndDelete(id);
      res.status(201).json({
        deletedCarBrand,
        message: "Successfully deleted the Car Brand details",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to delete the Car Brand details",
        error: error.message,
      });
    }
  }