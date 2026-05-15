//import express
const express = require('express');

//import cors (cross origin resource sharing)
const cors = require('cors');


//import mongoose
const mongoose = require('mongoose');
const router = require('./routes/userRoutes');


const url = "mongodb+srv://izeeq:passworld@cluster0.shw6krr.mongodb.net/userDB?appName=Cluster0"
const local_url = "mongodb://localhost:27017/userDB"

mongoose.connect(local_url)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.error("Connection Error: ", err));

//create express app
const app = express();
const port = 7777;
app.use(cors());
app.use(express.json());

//use routes
app.use('/api', router);

app.get('/', function (req, res) {
    res.send("api is ready for use");
})

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
})