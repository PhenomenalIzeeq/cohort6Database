const userModel = require("../model/userModel");

const getAllUsers = async (req,res)=>{
    try{
        const getAll = await userModel.find();
        return res
        .status(200)
        .json({
            message: "Users fectched successfully",
            data: getAll
        });
    }catch(error){
        return res
        .status(500)
        .json({
            message: "Error fetching Users",
            error: error.message
        });
    }
};


const getOneUser= async(req,res)=>{
    try{
        const getOne= await userModel.findById(req.params.id);
        return res
        .status(200)
        .json({
            message: "User fetched successfully",
            data: getOne
        });
    }catch (error){
        return res
        .status(500)
        .json({
            message: "Error fetching User",
            error:error.message
        });
    }
};