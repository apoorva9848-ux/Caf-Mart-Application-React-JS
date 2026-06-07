const express = require('express')
const expressAsyncHandler = require('express-async-handler')
const appUser = express.Router()
const bcryptjs = require('bcryptjs')
const jwt = require('jsonwebtoken')

require("express-async-handler")
// var cloudinary = require("cloudinary").v2;
// const { CloudinaryStorage } = require("multer-storage-cloudinary");
// const multer = require("multer");

// //configure cloudinary
// cloudinary.config({
//     cloud_name: der5jvqkk,
//     api_key: 951235779484955,
//     api_secret: XKiHcH9NKpAVfv_0Z - ksv6EP6u4,
//     secure: true,
// });

// //config cloudinary storage
// const cloudinaryStorage = new CloudinaryStorage({
//     cloudinary: cloudinary,
//     params: async (req, file) => {
//         return {
//             folder: "vnr2022",
//             public_id: file.fieldname + "-" + Date.now(),
//         };
//     },
// });

// //configure multer
// var upload = multer({ storage: cloudinaryStorage });
appUser.use(express.json())


// Creating Routes


// Route for reading all users => GET
appUser.get('/getusers', expressAsyncHandler(async (request, response) => {

    // Get products collection onject from server.js
    let users = request.app.get("users")

    // DB operation to get all products => find()
    let allusers = await users.find().toArray();

    // Displaying recived products to Developer
    response.send({ message: "All USers", payload: allusers })

}));


// Route for creating new user => POST
appUser.post('/create', expressAsyncHandler(async (request, response) => {

    //get userCollectionObject
    let users = request.app.get("users");
    //get userObj from client
    let newUserObj = request.body;
    //seacrh for user by username
    let userOfDB = await users.findOne({
        username: newUserObj.username,
    });
    //if user existed
    if (userOfDB !== null) {
        response.send({
            message: "Username has already taken..Plz choose another",
        });
    }
    if (newUserObj.password !== newUserObj.repassword) {
        response.send({
            message: "Passwords did not match",
        });
    }
    // if user not existed
    else {
        //hash password
        let hashedPassword = await bcryptjs.hash(newUserObj.password, 6);
        //replace plain password with hashed password in newUserObj
        newUserObj.password = hashedPassword;
        //insert newUser
        await users.insertOne(newUserObj);
        //send response
        response.send({ message: "New User created" });
    }

}));

// Route for Login User => POST
appUser.post('/login', expressAsyncHandler(async (request, response) => {
    //get userCollectionObject
    let users = request.app.get("users");
    //get user credentials obj from client
    let loginObj = request.body
    //seacrh for user by username
    let userOfDB = await users.findOne({ username: loginObj.username });
    //if username not existed
    if (userOfDB == null) {
        response.send({ message: "Invalid user" })
    }
    //if username existed
    else {
        //compare passwords
        let status1 = await bcryptjs.compare(loginObj.password, userOfDB.password);
        // let status2 = await bcryptjs.compare(loginObj.userType, userOfDB.userType);

        //if passwords not matched
        if (status1 == false) {
            response.send({ message: "Invalid password" })
        }
        // if (status2 == false) {
        // response.send({ message: "Invalid userType" })
        // }
        //if passwords are matched
        else {
            //create token
            const key = process.env.SECRETKEY;
            let token = jwt.sign({ username: userOfDB.username }, key, { expiresIn: 60 })
            //send token
            response.send({ message: "login success", payload: token, userObj: userOfDB })
        }
    }
}));

// Route for updating userdata => PUT
appUser.put('/update/:username', expressAsyncHandler(async (req, res) => {
    // Get products collection object
    let users = req.app.get("users")

    // Get data from client
    let userObj = req.body;
    // Methods to deal with Blocking processes ( DB operations )
    // Method-3 : Using async-await
    await users.updateOne({ username: userObj.username }, { $set: { ...userObj } })

}));


// Route for deleting a user => DELETE
appUser.delete('/delete/:username', expressAsyncHandler(async (req, res) => {

}));

// Exporting module
module.exports = appUser;