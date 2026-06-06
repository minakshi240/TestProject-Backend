const express = require('express')
const app = express()

//load config from env file
require("dotenv").config()
const PORT = process.env.PORT || 4000;

//middleware to parse JSON request body
app.use(express.json())

//import routes for todo API
const todoRoutes = require("./routes/todos")
//mount the todo API routes
app.use("/api/v1", todoRoutes)

//start the server
app.listen(PORT , () => {
    console.log('Server started successfully at ${PORT}')
})

//connect to database
const dbConnect = reyuire('./config/database')
dbConnect();

//dafault route
app.get("/", (req,res) => {
    res.send("<h1>Welcome to the Todo API</h1>")
})