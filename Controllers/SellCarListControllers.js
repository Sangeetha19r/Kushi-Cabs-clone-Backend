const sellCarList = require("../Model/SellCarList");

exports.createSellCarList = async (req, res) => {
  const {
    CarPrice,
    carBrand,
    carYear,
    kilometersDriven,
    FuelType,
    bodyType,
    transmission,
    seat,
    rto,
    location,
    ownerDetails,
    moreDetails,
  } = req.body;

  try {
   
    const newSellCarList = await sellCarList.create({
      CarPrice,
      carBrand,
      carYear,
      kilometersDriven,
      FuelType,
      bodyType,
      transmission,
      seat,
      rto,
      location,
      ownerDetails,
      moreDetails,
    });

    if (!newSellCarList) {
      return res
        .status(400)
        .json({ error: "Something went wrong, we cannot add the car" });
    }

    res.status(200).json({ newSellCarList, status: "Success" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "API Error" });
  }
};

exports.uploadCarimages = async (req, res) => {
  const { sellCarSiltid } = req.body;

  try {
    let carImages = [];

    if (req.files && req.files.length > 0) {
      req.files.forEach((file) => {
        if (file.fieldname === "carImages") {
          carImages.push(file.filename);
        }
      });
    }

    // If no files were processed, return error
    if (carImages.length === 0) {
      return res.status(400).json({
        error: "No car images were uploaded",
      });
    }

    // Push all images to the carImage array
    const updategalleryimage = await sellCarList.findOneAndUpdate(
      { _id: sellCarSiltid },
      { $push: { carImage: { $each: carImages.map(img => ({ carImages: img })) } } }, 
      { new: true }
    );
    
    if (!updategalleryimage) {
      return res.status(400).json({
        error: "Something is wrong",
      });
    }
    return res.status(200).json({
      updateddata: updategalleryimage,
      message: "Successfully updated the car images",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "Failed to update the car images",
    });
  }
};


exports.deleteCarimages = async (req, res) => {
  const { sellCarSiltid,id } = req.body;

  try {
   

    const updategalleryimage = await sellCarList.findOneAndUpdate(
      { _id: sellCarSiltid },
      { $pull: { carImage: { _id: id } } }, 
      { new: true }
    );
    if (!updategalleryimage) {
      return res.status(400).json({
        error: "Something is wrong",
      });
    }
    return res.status(200).json({
      updateddata: updategalleryimage,
      message: "Successfully deleted the swiper images",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "Failed to update the swiper images",
    });
  }
};


exports.getsellCarList = async (req, res) => {
  try {
    const getSellCarList = await sellCarList.find({});
    res.status(201).json({ data1: getSellCarList });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Failed to retrieve the Sold Car list details.",
    });
  }
};

exports.getsellCarListById = async (req, res) => {
  const id = req.params.id;
  try {
    const getsellCarList = await sellCarList.findById(id);
    res.status(201).json({data1 : getsellCarList});
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Failed to retrive the sold CarList details",
    });
  }
};

exports.updatesellCarList = async (req, res) => {
  const id = req.params.id;
  const {
    CarPrice,
    carBrand,
    carYear,
    kilometersDriven,
    FuelType,
    bodyType,
    transmission,
    seat,
    rto,
    location,
    ownerDetails,
    moreDetails,
  } = req.body;


  try {
    let UpdatedData = {};
    if (CarPrice) {
      UpdatedData["CarPrice"] = CarPrice;
    }
    if (carBrand) {
      UpdatedData["carBrand"] = carBrand;
    }
    if (carYear) {
      UpdatedData["carYear"] = carYear;
    }
    if (kilometersDriven) {
      UpdatedData["kilometersDriven"] = kilometersDriven;
    }
    if (FuelType) {
      UpdatedData["FuelType"] = FuelType;
    }
    if (bodyType) {
      UpdatedData["bodyType"] = bodyType;
    }
    if (transmission) {
      UpdatedData["transmission"] = transmission;
    }
    if (seat) {
      UpdatedData["seat"] = seat;
    }
    if (rto) {
      UpdatedData["rto"] = rto;
    }
    if (location) {
      UpdatedData["location"] = location;
    }
    if (ownerDetails) {
      UpdatedData["ownerDetails"] = ownerDetails;
    }
    if (moreDetails) {
      UpdatedData["moreDetails"] = moreDetails;
    }

    const updatedsellCarList = await sellCarList.findByIdAndUpdate(
      { _id: id },
      { $set: UpdatedData },
      { new: true }
    );
    if (!updatedsellCarList) {
      return res.status(400).json({ error: "sold Car List details not found" });
    }
    return res.status(201).json({
      sucess: "sold Car List Details Updated Successfully",
      updatedsellCarList,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "API Error" });
  }
};

exports.deletesellCarList = async (req, res) => {
  const id = req.params.id;
  try {
    let deletedsellCarList = await sellCarList.findByIdAndDelete(id);
    res.status(201).json({
      deletedsellCarList,
      message: "Successfully deleted the sold Car List details",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Failed to delete the sold Car List details",
      error: error.message,
    });
  }
};

exports.editCarimages = async (req, res) => {
  const { sellCarSiltid, galleryid } = req.body;
console.log(" sellCarSiltid, galleryid", sellCarSiltid, galleryid);

  try {
    let carImages;

    if (req.files && req.files.length > 0) {
      req.files.forEach((file) => {
        if (file.fieldname === "carImages") {
          swiperimages=file.filename;
        }
      });
    }

    console.log("projectid, galleryid", sellCarSiltid, galleryid, carImages);

    // If only one image is uploaded, push the single string

    
    const updategalleryimage = await sellCarList.findOneAndUpdate(
      { _id: sellCarSiltid, "carImage._id": galleryid }, // Match projectid and galleryid
      { "carImage.$.carImages": carImages   }, // Push a single image (no $each)
      { new: true } // Return the updated document
    );
    if (!updategalleryimage) {
      return res.status(400).json({
        error: "Something is wrong",
      });
    } else {
      res.status(201).json({
        updateddata: updategalleryimage,
        message: "Successfully updated the swiper images",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "Failed to update the swiper images",
    });
  }
};
