const RoundTripBooking=require("../../../Model/Home/OutStation/RoundTrip");

exports.createRoundTripBooking=async(req,res)=>{
    const{selectSource,selectDestination,pickupDate,pickupTime,returnDate,returnTime,customerName,mobileNo,email,location}=req.body;

    try {
        const newRoundTripBooking=await RoundTripBooking.create({
          selectSource,selectDestination,pickupDate,pickupTime,returnDate,returnTime,customerName,mobileNo,email,location
        });
        if(!newRoundTripBooking){
            return res.status(400).json({
                error:"We Cannot add Something went wrong"
            });
        }
        res.status(200).json({newRoundTripBooking,
            status:"Success"
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({error:"API Error"});
    }
}

exports.getRoundTripBooking=async(req,res)=>{
    try {
        const getRoundTripBooking=await RoundTripBooking.find({});
        res.status(201).json({data1:getRoundTripBooking});
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Failed to retrive the Round Trip Booking details",
        });
    }
}

// exports.getRoundTripBookingById = async (req, res) => {
//     const id = req.params.id;
//     try {
//       const getRoundTripBooking = await RoundTripBooking.findById(id);
//       res.status(201).json(this.getRoundTripBooking);
//     } catch (error) {
//       console.log(error);
//       res.status(500).json({
//         message: "Failed to retrive the Round Trip Booking details",
//       });
//     } 
//   };

//   exports.updateRoundTripBooking = async (req, res) => {
//     const id = req.params.id;
//     const {  enterFromCity,enterToCity,pickupDate,pickupTime,returnDate,returnTime } = req.body;
  
//     try {
  
//       let UpdatedData={};
//       if(enterFromCity){
//         UpdatedData["enterFromCity"]=enterFromCity;
//       }if(enterToCity){
//         UpdatedData["enterToCity"]=enterToCity;
//       }if(pickupDate){
//         UpdatedData["pickupDate"]=pickupDate;
//       }if(pickupTime){
//         UpdatedData["pickupTime"]=pickupTime;
//       }if(returnDate){
//         UpdatedData["returnDate"]=returnDate;
//       }if(returnTime){
//         UpdatedData["returnTime"]=returnTime;
//       }
      
//       const updatedRoundTripBooking = await RoundTripBooking.findByIdAndUpdate(
//         {_id :id},
//         { $set:UpdatedData  },
//         { new: true }
//       );
//       if (!updatedRoundTripBooking) {
//         return res.status(400).json({ error: " updated Round Trip Booking details not found" });
//       }
//       return res
//         .status(201)
//         .json({
//           sucess: "Round Trip Booking Details Updated Successfully",
//           updatedAboutBanner,
//         });
//     } catch (error) {
//       console.log(error);
//       return res.status(500).json({ error: "API Error" });
//     }
//   };

exports.deleteRoundTripBooking = async (req, res) => {
    const id = req.params.id;
    try {
      let deletedRoundTripBooking = await RoundTripBooking.findByIdAndDelete(id);
      res.status(201).json({
        deletedRoundTripBooking,
        message: "Successfully deleted the Round Trip Booking details",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to delete the Round Trip Booking details",
        error: error.message,
      });
    }
  };