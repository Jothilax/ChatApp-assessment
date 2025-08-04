const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const saltRounds = 10 ;

const addUser = async(req,res,next)=>{
try{
    req = req.body(name,email,password);
    if(req != "" || null){
        bcrypt.hash(password, saltRounds, function(err, hassedpassword) {
            localStorage.setItem({"password" : hassedpassword});
        });
    
        const newUser = User.create({name,email,hassedpassword});
        newUser.save();
        res.status(200).send("user added successfully");

        const token = jwt.sign({"user_id": user_id.tokem});
        return res.token;
    }else{
        return res.status(400).send("unauthorized");

    }
   

}catch(e){
console.log(e.error);
}
    

}

module.exports = addUser;