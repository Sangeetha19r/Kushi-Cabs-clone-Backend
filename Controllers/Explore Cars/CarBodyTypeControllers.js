const CarBodyType=require("../../Model/Explore Cars/BodyType");

exports.createCarBodyType=async(req,res)=>{
    const{bodyType}=req.body;
try {
    const newCarBodyType=await CarBodyType.create({
        bodyType
    });
    if(!newCarBodyType){
        return res.status(400).json({error:"something went wrong , we cannot add"});
    }
    res.status(200).json({
        newCarBodyType,
        status:"Sucess"
    })
} catch (error) {
    console.log(error);
   res.status(500).json({error:"API Error"}) 
}
}

exports.getCarBodyType=async(req,res)=>{
    try {
        const getCarbodyType=await CarBodyType.find({});
        res.status(201).json({data1:getCarbodyType})
    } catch (error) {
        console.log(error);
        res.status(500).json({error:"Failed to retrive the Car Bodytype"})
    }
};

exports.updateCarBodyType=async(req,res)=>{
    const id=req.params.id;
    const{bodyType}=req.body;
    try {
        let updatedData={};
        if(bodyType){
            updatedData["bodyType"]=bodyType;
        }

        const updatedCarBodyType=await CarBodyType.findByIdAndUpdate(
            {_id:id},
            {$set:updatedData},
            {new:true}
        );
        if(!updatedCarBodyType){
            return res.status(400).json({error:"Car Body Type results are not found"})
        }
        return res.status(201).json({updatedCarBodyType,
            sucess:"Car BodyType details updated Sucessfully"
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({error:"API Error"})
    }
};

exports.deleteCarBodyType=async(req,res)=>{
    const id=req.params.id;
    try {
        const deletedCarBodyType=await CarBodyType.findByIdAndDelete(id);
        res.status(201).json({deletedCarBodyType,message:"Successfully deleted the Car BodyType details"})
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Failed to delete the Car Bodytype details",
            error: error.message,
        })
    }
}