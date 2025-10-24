const AirportTaxiBooking=require("../../../Model/Home/Airport/AirportTaxiBooking");


exports.createAirportTaxiBooking=async(req,res)=>{

    
        const{airportPickDrop,enterPickDropLocation,kempeGowdaAirport,pickupDate,pickupTime,location,customerName,mobileNo,email}=req.body;

        try {
            const newAirportTaxiBooking=await AirportTaxiBooking.create({
                airportPickDrop,enterPickDropLocation,kempeGowdaAirport,pickupDate,pickupTime,location,customerName,mobileNo,email});
            if(!newAirportTaxiBooking){
                return res.status(400).json({
                    error: "We Cannot add something went wrong",
                  });
            }
            res.status(200).json({ newAirportTaxiBooking, status: "Sucess" });
        } catch (error) {
            console.log(error);
    return res.status(500).json({error:"API Error"})
        }
}


exports.getAirportBookingTaxi=async(req,res)=>{
    try {
        const getAirportBookingtaxi=await AirportTaxiBooking.find({});
        res.status(201).json({data1:getAirportBookingtaxi});
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Failed to retrive the Airport Taxi Booking details",
        });
    }
}

exports.getAirportBookingTaxiById = async (req, res) => {
    const id = req.params.id;
    try {
      const getAirportBookingTaxi = await AirportTaxiBooking.findById(id);
      res.status(201).json(this.getAirportBookingTaxi);
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to retrive the  Airport Taxi Booking  details",
      });
    } 
  };

//   exports.updateAirportTaxiBooking = async (req, res) => {
//     const id = req.params.id;
//     const {  airportPickDrop,enterPickDropLocation,kempeGowdaAirport,pickupDate,pickupTime} = req.body;
  
//     try {
  
//       let UpdatedData={};
//       if(airportPickDrop){
//         UpdatedData["airportPickDrop"]=airportPickDrop;
//       }if(enterPickDropLocation){
//         UpdatedData["enterPickDropLocation"]=enterPickDropLocation;
//       }if(kempeGowdaAirport){
//         UpdatedData["kempeGowdaAirport"]=kempeGowdaAirport;
//       }if(pickupDate){
//         UpdatedData["pickupDate"]=pickupDate;
//       }if(pickupTime){
//         UpdatedData["pickupTime"]=pickupTime;
//       }
      
//       const updatedAirportTaxiBooking = await AirportTaxiBooking.findByIdAndUpdate(
//         {_id :id},
//         { $set:UpdatedData  },
//         { new: true }
//       );
//       if (!updatedOneWay) {
//         return res.status(400).json({ error: " One Way  details not found" });
//       }
//       return res
//         .status(201)
//         .json({
//           sucess: "Airport Taxi Booking Details Updated Successfully",
//           updatedAboutBanner,
//         });
//     } catch (error) {
//       console.log(error);
//       return res.status(500).json({ error: "API Error" });
//     }
//   };

  exports.deleteAirportTaxiBooking = async (req, res) => {
    const id = req.params.id;
    try {
      let deletedAirportTaxiBooking = await AirportTaxiBooking.findByIdAndDelete(id);
      res.status(201).json({
        deletedAirportTaxiBooking,
        message: "Successfully deleted the Airport Taxi Booking details",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to delete the Airport Taxi Booking details",
        error: error.message,
      });
    }
  }
