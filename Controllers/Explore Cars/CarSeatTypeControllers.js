const CarSeartype=require("../../Model/Explore Cars/CarSeat");

exports.createCarSeatType=async(req,res)=>{
    const{seatType}=req.body;
try {
    const newCarSeatType=await CarSeartype.create({
        seatType
    });
    if(!newCarSeatType){
        return res.status(400).json({error:"we cannot add something went wrong"})
    }
    res.status(200).json({newCarSeatType,status:"Sucess"})
} catch (error) {
    console.log(error);
    res.status(500).json({error:"API Error"})
}
};

exports.getCarSeatType=async(req,res)=>{
    try {
       const getcarseatType=await CarSeartype.find({});
       res.status(201).json({data1:getcarseatType})
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Failed to retrive the car seat typr details"})
    }
}

exports.updatecarSeatType=async(req,res)=>{
    const id=req.params.id;
    const{seatType}=req.body;

    try {

        let updatedData={};
        if(seatType){
            updatedData["seatType"]=seatType;
        }
        const updatedCarseatType=await CarSeartype.findByIdAndUpdate(
            {_id:id},
            {$set:updatedData},
            {new:true}
        )
        if(!updatedCarseatType){
            return res.status(400).json({ error: " Car Seat details not found" })
        }
        return res
        .status(201)
        .json({
          sucess: " Car Seat Details Updated Successfully",
          updatedCarseatType,
        });
    } catch (error) {
       console.log(error);
       return res.status(500).json({ error: "API Error" });
    }
};

exports.deleteCarSeartype = async (req, res) => {
    const id = req.params.id;
    try {
      let deletedCarSeartype = await CarSeartype.findByIdAndDelete(id);
      res.status(201).json({
        deletedCarSeartype,
        message: "Successfully deleted the Car Seat type details",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to delete the Car Seat type details",
        error: error.message,
      });
    }
  }