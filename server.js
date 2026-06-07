// Importing Express
const express = require('express')
const app = express()

// Importing MongoDB
const db = require("mongodb").MongoClient

// Import path to connect to frontend
// path -> core module
const path = require('path')

// Import dotenv module
require("dotenv").config()

// MongoDB Atlas - url
const dburl = process.env.DBURL;


// VERY IMPORTANT STATEMENT TO CONNECT FRONTEND AND BACKEND
app.use(express.static(path.join(__dirname, './build')))

// Connecting with server => Important
db.connect(dburl)
    .then((client) => {

        // Verifying DB Collection
        console.log("\nConnected to Database Successfully !!\n")

        // Get Database Object
        let dbObj = client.db("UserProduct")

        // Create Collection Objects
        let users = dbObj.collection("users")
        let products = dbObj.collection("products")
        let cart = dbObj.collection("cart")

        // Sharing Collection Objects to API
        app.set("users", users)
        app.set("products", products)
        app.set("cart", cart)


    })
    .catch(err => console.log('\nError in Connecting Database\n\n', err))





// Importing modules
const appUser = require('./APIs/userApi')
const appPro = require('./APIs/proApi')

// Using imported api's according to the path.
app.use('/userapi', appUser)
app.use('/proapi', appPro)

//Dealing with Page refresh
app.use('*', (req, res) => {
    res.sendFile(path.join(__dirname, './build/index.html'))
})

// Error Handling => Invalid path
app.use((req, res, next) => {
    res.send({ message: `The url ${req.url} is invalid.` })
})

// Error Handling => Syntax Invalid
app.use((error, req, res, next) => {
    res.send({ message: 'Error', purpose: `${error.message}` })
})

// Allocating port number
const port = process.env.PORT;
app.listen(port, () => console.log("Server running successfully on port 4005 !!"))