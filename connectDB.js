const mongoose = require('mongoose');
// const dotenv = require('dotenv');
const connectToDB = async ()=>{
    try{
        await mongoose.connect("mongodb+srv://jothilakshmi2162000:jothisujith%402114@cluster0.7vmmnnk.mongodb.net/chatapp?retryWrites=true&w=majority&appName=Cluster0");
        console.log("db connected");
    }catch(e){
        console.log("Error : " , e.error);
    }
}

module.exports = connectToDB;