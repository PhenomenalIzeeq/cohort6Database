const express= require('express')
const { newUser, getAllUsers, getOneUser, deleteUser,updateUser } = require('../controller/userController');


const router= express.Router();

router.get("/getAllUsers", getAllUsers);
router.get("/getOneUser", getOneUser);
router.post("/newUser", newUser);
router.delete("/deleteUser/:id", deleteUser);
router.patch("/updateUser/:id", updateUser);
module.exports= router;