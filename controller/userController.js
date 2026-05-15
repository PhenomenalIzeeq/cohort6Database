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

const newUser= async (req, res)=>{
    try{
        const {username, password, email, phonenumber}=req.body;
        const user= await userModel.create({
            username,
            password,
            email,

    });
    return res
    .status(201)
    .json({message: "user created successfully", data: user
    })
    }catch(error){
        return res
        .status(500)
        .json({message: "Error creating user"
        })
    }
};

const updateUser= async (req, res)=>{
    try { const {phonenumber,username}= req.body;
    const update= await userModel.findByIdAndUpdate(
        req.params.id,
        {phonenumber,username},
        {new:true},
    );
    return res.status(200).json({
        message:"User updated sucessfully",
         data:update})
        
    } catch (error) {return res
        .status(500)
        .json({message:"Error updating user",error: error.message});
        
    }
};

const deleteUser=async(req, res)=>{
    try { const delete_user= await userModel.findByIdAndDelete(req.params.id);
        return res .status(200).json({message:"User deleted successfully", data: delete_user});
    } catch (error) {return res.status(500).json({message:"Error deleting user", error: error.message})
        
    };
}

module.exports={
    getAllUsers,
    getOneUser,
    newUser,
    updateUser,
    deleteUser
};
