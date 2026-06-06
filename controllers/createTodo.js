//import the model
const Todo = require('../models/Todo')

//define router handler
exports.createTodo = async(req,res) => {
    try{
        //extract title and description from request body
        const {title, description} = req.body
        //create a new todo object and insert in db
        const response = await Todo.create({title,description})
        //send a json response with a success flag
        rex.status(200).json(
            {
                success: true,
                data: response,
                message: "Todo created successfully"
            }
        )

    }
    catch(error) {
        console.error(error)
        console.log(err)
        res.status(500)
        .json({
            success: false,
            data: "Internal Server Error",
            message: error.message
        })
    }
}