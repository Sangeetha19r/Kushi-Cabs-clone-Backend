const DataCollection=require('../Model/DataCollectionFromTwopages');

exports.createDataCollection=async(req,res)=>{
    const{enterFromCity,enterToCity,pickupDate,pickUpTime,returnDate,returnTime,selectType,airportPickDrop,enterPickDropLocation,Airport,pickUpDate,pickUptime,selectedPackage,date,time,outStationTaxiId,localTaxiId,airportTaxiId}=req.body;
    try {
        // Convert Date objects to strings if they exist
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

        const newDataCollection=await DataCollection.create({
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
            airportTaxiId
        });
        if(!newDataCollection){
            return res.status(400).json({error:"something went wrong, we cannot add"})
        }
        res.status(201).json({newDataCollection,status:"Success"});
    } catch (error) {
        console.log(error);
        res.status(500).json({error:"API Error"})
    }

}

exports.getDataCollection = async (req, res) => {
    try {
      const getDataCollection = await DataCollection.find({}).populate('outStationTaxiId').populate('localTaxiId').populate('airportTaxiId');
      res.status(201).json({data1:getDataCollection});      
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to retrieve the Data Collection .",
      });
    }
  };

 