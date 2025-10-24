const OneWay = require("../../../Model/Home/OutStation/OneWay");

exports.createOneWay = async (req, res) => {
    const { selectSource, selectDestination, pickupDate, PickupTime,customerName,mobileNo,email,location } = req.body;
   try { 
    const newOneWay = await OneWay.create({
      selectSource,
      selectDestination,
        pickupDate, PickupTime,customerName,mobileNo,email,location
      });
      if (!newOneWay) {
        return res.status(400).json({
          error: "We Cannot add something went wrong",
        });
      }
      res.status(200).json({ newOneWay, status: "Sucess" });
   } catch (error) {
    console.log(error);
    return res.status(500).json({error:"API Error"});
   }
}


exports.getOneWay=async(req,res)=>{
    try {
        const getOneWay=await OneWay.find({});
        res.status(201).json({data1:getOneWay});
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Failed to retrive the One Way details",
        });
    }
}

// exports.getOneWayById = async (req, res) => {
//     const id = req.params.id;
//     try {
//       const getOneWays = await OneWay.findById(id);
//       res.status(201).json(data2:getOneWays);
//     } catch (error) {
//       console.log(error);
//       res.status(500).json({
//         message: "Failed to retrive the get One Way details",
//       });
//     } 
//   };

  // exports.updateOneWay = async (req, res) => {
  //   const id = req.params.id;
  //   const {   enterFromCity, enterToCity, date, time } = req.body;
  
  //   try {
  
  //     let UpdatedData={};
  //     if(enterFromCity){
  //       UpdatedData["enterFromCity"]=enterFromCity;
  //     }if(enterToCity){
  //       UpdatedData["enterToCity"]=enterToCity;
  //     }if(date){
  //       UpdatedData["date"]=date;
  //     }if(time){
  //       UpdatedData["time"]=time;
  //     }
      
  //     const updatedOneWay = await OneWay.findByIdAndUpdate(
  //       {_id :id},
  //       { $set:UpdatedData  },
  //       { new: true }
  //     );
  //     if (!updatedOneWay) {
  //       return res.status(400).json({ error: " One Way  details not found" });
  //     }
  //     return res
  //       .status(201)
  //       .json({
  //         sucess: "One Way Details Updated Successfully",
  //         updatedAboutBanner,
  //       });
  //   } catch (error) {
  //     console.log(error);
  //     return res.status(500).json({ error: "API Error" });
  //   }
  // };

    exports.deleteOneWay = async (req, res) => {
      const id = req.params.id;
      try {
        let deletedOneWay = await OneWay.findByIdAndDelete(id);
        res.status(201).json({
          deletedOneWay,
          message: "Successfully deleted the OneWay details",
        });
      } catch (error) {
        console.log(error);
        res.status(500).json({
          message: "Failed to delete the One Way details",
          error: error.message,
        });
      }
    };



