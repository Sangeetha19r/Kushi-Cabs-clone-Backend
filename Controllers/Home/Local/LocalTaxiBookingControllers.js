const LocalTaxiBooking=require("../../../Model/Home/Local/LocalTaxiBooking");

exports.createLocalTaxiBooking=async(req,res)=>{
    const{rentHour,pickupDate,pickupTime,customerName,mobileNumber,email,location}=req.body;
    try {
        const newLocalTaxiBooking=await LocalTaxiBooking.create({
            rentHour,pickupDate,pickupTime,customerName,mobileNumber,email,location});
        if(!newLocalTaxiBooking){
            return res.status(400).json({
                error: "We Cannot add something went wrong",
              });
        }
        res.status(200).json({ newLocalTaxiBooking, status: "Sucess" });
    } catch (error) {
        console.log(error);
    return res.status(500).json({error:"API Error"})
    }
};

exports.getLocalTaxiBooking=async(req,res)=>{
    try {
        const getLocalTaxiBooking=await LocalTaxiBooking.find({});
        res.status(201).json({data1:getLocalTaxiBooking});
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Failed to retrive the Local Taxi Booking  details",
        });
    }
};

exports.deleteLocalTaxiBooking = async (req, res) => {
    const id = req.params.id;
    try {
      let deletedLocalTaxiBooking = await LocalTaxiBooking.findByIdAndDelete(id);
      res.status(201).json({
        deletedLocalTaxiBooking,
        message: "Successfully deleted the Local Taxi Booking details",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to delete the Local Taxi Booking  details",
        error: error.message,
      });
    }
  }