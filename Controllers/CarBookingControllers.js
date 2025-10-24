const CarBookingEnd = require("../Model/CarBooking");

exports.createCarBookingEnd = async (req, res) => {
  const {
    enterFromCity,
    enterToCity,
    pickupDate,
    pickUpTime,
    returnDate,
    returnTime,
    selectType,
    airportPickDrop,
    enterPickDropLocation,
    Airport,
    pickUpDate,
    pickUptime,
    selectedPackage,
    date,
    time,
    outStationTaxiId,
    localTaxiId,
    airportTaxiId,
    fullname,
    mobileNo,
    email,
    pickupLocationEnd,
    selectDateEnd,
  } = req.body;

  try {
    // Format dates to strings if they exist
    const formatDate = (dateValue) => {
      if (!dateValue) return dateValue;
      if (typeof dateValue === 'object' && dateValue.constructor === Object) {
        // Handle empty object case
        return null;
      }
      if (dateValue instanceof Date) {
        return dateValue.toISOString();
      }
      return dateValue;
    };

    // Convert mobile number to number if it's a string
    const formatMobileNo = (mobile) => {
      if (!mobile) return mobile;
      if (typeof mobile === 'string') {
        return parseInt(mobile.replace(/\D/g, ''), 10);
      }
      return mobile;
    };

    const newcreateCarBookingEnd = await CarBookingEnd.create({
      enterFromCity,
      enterToCity,
      pickupDate: formatDate(pickupDate),
      pickUpTime,
      returnDate: formatDate(returnDate),
      returnTime,
      selectType,
      airportPickDrop,
      enterPickDropLocation,
      Airport,
      pickUpDate: formatDate(pickUpDate),
      pickUptime,
      selectedPackage,
      date: formatDate(date),
      time,
      outStationTaxiId,
      localTaxiId,
      airportTaxiId,
      fullname,
      mobileNo: formatMobileNo(mobileNo),
      email,
      pickupLocationEnd,
      selectDateEnd: formatDate(selectDateEnd),
    });
    
    if (!newcreateCarBookingEnd) {
      return res
        .status(400)
        .json({ error: "something went wrong, we cannot add" });
    }

    res.status(200).json({ status: "Success", newcreateCarBookingEnd });
  } catch (error) {
    console.log("CarBookingEnd Error:", error);
    res.status(500).json({ 
      error: "API Error",
      details: error.message,
      validationErrors: error.errors || null
    });
  }
};

exports.getCarBookingEnd = async (req, res) => {
  try {
    const getCarBookingEnd = await CarBookingEnd.find({})
      .populate({
        path: "outStationTaxiId",
        populate: {
          path: "taxiName",
          model: "Taxi",
        },
      })
      .populate({
        path: "localTaxiId",
        populate: {
          path: "taxiName",
          model: "Taxi",
        },
      })
      .populate({
        path: "airportTaxiId",
        populate: {
          path: "TaxiName",
          model: "Taxi",
        },
      });
    res.status(201).json({ data1: getCarBookingEnd });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Failed to retrieve the  Car Booking Details .",
    });
  }
};

exports.deleteCarBookingEnd = async (req, res) => {
  const id = req.params.id;
  try {
    let deleteCarBookingEnd = await CarBookingEnd.findByIdAndDelete(id);
    res.status(201).json({
      deleteCarBookingEnd,
      message: "Successfully deleted the Car Booking details",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Failed to delete the Car Booking details",
      error: error.message,
    });
  }
};
