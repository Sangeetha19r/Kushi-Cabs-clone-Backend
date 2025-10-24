const CarSellingEnquery=require('../Model/CarSellingEnquery');


exports.createCarSellingEnquery=async(req,res)=>{
    const{email,phoneNo,text}=req.body;
    try {
        const newCarSellingEnquery=await CarSellingEnquery.create({
          email,phoneNo,text
        });
        if(!newCarSellingEnquery){
            return res.status(400).json({error:"something went wrong, we cannot add"})
        }
        res.status(200).json({newCarSellingEnquery,status:"Success"});
    } catch (error) {
        console.log(error);
        res.status(500).json({error:"API Error"})
    }
};

exports.getCarSellingEnquery = async (req, res) => {
    try {
      const getCarSellingEnquery= await CarSellingEnquery.find({});
      res.status(201).json({data1:getCarSellingEnquery});      
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to retrieve the CarSelling Enquery details.",
      });
    }
  };

  exports.deleteCarSellingEnquery = async (req, res) => {
    const id = req.params.id;
    try {
      let deletedCarSellingEnquery= await CarSellingEnquery.findByIdAndDelete(id);
      res.status(201).json({
        deletedCarSellingEnquery,
        message: "Successfully deleted the CarSelling Enquery details",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Failed to delete the CarSelling Enqueryr details",
        error: error.message,
      });
    }
  };