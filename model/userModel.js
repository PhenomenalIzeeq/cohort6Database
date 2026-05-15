const mongoose= require('mongoose');
const userSchema= new mongoose.Schema({
    username:{
        type : String,
    },
    password:{
        type : String,
        required : true
    },
    email:{
        type : String,
        required : true,
        unique : true
    },
    phonenumber:{
        type : Number,
    },
})

module.exports = mongoose.model("user", userSchema);