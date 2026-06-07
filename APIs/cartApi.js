const express = require('express')
const expressAsyncHandler = require('express-async-handler')
const appPro = express.Router()
require("express-async-handler")

appPro.use(express.json())

// Creating Routes

// To deal with Blocking processes ( DB operations )
// Method-1 : Using CallBacks -> Ex: create product
// Method-2: Using Promises
// Method-3: Async-Await

// Handle Asynchronous Errors
// Method-1 : try{} catch()
// Method-2 : express-async-handler()


// Route for reading all products => GET
appPro.get('/getcartproducts', async (request, response) => {

    // Get cartproducts collection onject from server.js
    let cart = request.app.get("cart")

    // DB operation to get all cartproducts => find()
    let pros = await cart.find().toArray();

    // Displaying recived products to Developer
    response.send({ message: "All Products", payload: pros })
})

// Route for reading user by pid => GET
appPro.get('/getcartproduct/:pid', expressAsyncHandler(async (request, response) => {

    // params to get pid , property of request
    let proId = (+request.params.pid);

    // Get products collection onject from server.js
    let cart = request.app.get("cart")

    // DB operation to get Product => findOne()
    let pro = await cart.findOne({ pid: proId })

    // Displaying recived products to Developer
    if (pro == null)
        response.send({ message: "No Data Available." });
    else
        response.send({ message: "Product received", payload: pro })

}))

// Route for creating new user => POST
appPro.post('/createcartpro', (req, res) => {

    // Get products collection onject from server.js
    let cart = req.app.get("cart")

    // Get data from client
    let proObj = req.body;

    cart.insertOne(proObj, (err, res) => {
        if (err) {
            console.log("Error", err)
        }
        else {
            res.send({ message: 'Success!' })
        }
    })
});

// // Route for updating userdata => PUT
// appPro.put('/update/:pid', expressAsyncHandler(async (req, res) => {
//     // Get products collection object
//     let products = req.app.get("products")

//     // Get data from client
//     let proObj = req.body;
//     // Methods to deal with Blocking processes ( DB operations )
//     // Method-3 : Using async-await
//     await products.updateOne({ pid: proObj.pid }, { $set: { ...proObj } })

// }));


// Route for deleting a user => DELETE
appPro.delete('/delete/:pid', expressAsyncHandler(async (req, res) => {
    // params to get pid , property of request
    let proId = (+req.params.pid);

    // Get products collection onject from server.js
    let cart = req.app.get("cart")

    // DB operation to get Product => findOne()
    await cart.deleteOne({ pid: proId })

}));

// Exporting module
module.exports = appPro;