const FuelType=require("../../Model/Explore Cars/FuelType");


exports.createFuelType=async(req,res)=>{
    const{fuelType}=req.body;
    try {
        const newFuelType=await FuelType.create({
            fuelType
        });
        if(!newFuelType){
            return res.status(400).json({error:"we cannot add, something went wrong"})
        }
        res.status(200).json({newFuelType,status:"Sucess"})
    } catch (error) {
        console.log(error);
        res.status(500).json({error:"API Error"})
    }
}

exports.getFuelType=async(req,res)=>{
    try {
       const getFuelType=await  FuelType.find({});
       res.status(201).json({data1:getFuelType});
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Failed to retrive the Fuel type Details"})
    }
}

exports.updateFuelType=async(req,res)=>{
    const id=req.params.id;
    const{fuelType}=req.body
    try {
        let updatedData={};
        if(fuelType){
            updatedData["fuelType"]=fuelType;
        }

        const updatedFuelType=await FuelType.findByIdAndUpdate(
            {_id:id},
            {$set:updatedData},
            {new:true}
        )
        if(!updatedFuelType){
            return res.status(400).json({error:"Fuel Type details not found"})
        }
        return res.status(201).json({sucess:"Fuel type updated Sucessfully",
            updatedFuelType
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "API Error" });
    }
}

exports.deleteFuelType=async(req,res)=>{
    const id=req.params.id;
    try {
        let deletedFuelType = await FuelType.findByIdAndDelete(id);
        // console.log(id);
        // console.log("deletedKilometerDriven",deletedKilometerDriven);
        
        res.status(201).json({
            deletedFuelType,
          message: "Successfully deleted the Fuel Type  details",
        });
    } catch (error) {
        console.log(error);
      res.status(500).json({
        message: "Failed to delete the Car Fuel Type details",
        error: error.message,
      });
    }
}