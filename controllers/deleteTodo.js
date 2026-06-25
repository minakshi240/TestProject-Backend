//import the model
const Todo = require('../models/Todo')

//define router handler
exports.deleteTodo = async(req,res) => {
    try{
        const { id } = req.params;
        await Todo.findByIdAndDelete(id)

        res.json({
            sucess: true,
            message: 'Todo deleted successfully'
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
