//import the model
const Todo = require('../models/Todo')

//define router handler
exports.getTodo = async(req,res) => {
    try{
        //fetch all todo items from database
        const todos = await Todo.find({})

        //response
        res.status(200)
        .json({
            success: true,
            data: odos,
            message: "Todos fetched successfully"
        })
    }
    catch(error) {
        console.error(err)
        res.status(500)
        .json({
            success: false,
            error: err.message,
            message: "Internal Server Error"
        })

    }
}

exports.getTodoById = async(req,res) => {
    try{
        //extract todo items based on id from database
        const id = req.params.id
        const todo = await Todo.findById({_id: id})

        //data for given id not found
        if(!todo) {
            return res.status(404)
            .json({
                success: false,
                message: "Data not found for the given id"
            })
        }

        //data for given id found
        res.status(200)
        .json({
            success: true,
            data: todo,
            message: `Todo ${id} fetched successfully for the given id`
        })
    }
    catch{
        console.error(err)
        res.status(500)
        .json({
            success: false,
            error: err.message,
            message: "Internal Server Error"
        })

    }
}