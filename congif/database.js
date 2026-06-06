const mongoose = require('mongoose')

require('dotenv').config()

const dbConnect = () => {
    mongoose.connect(process.env.DATABASE_URL,{
        useNewUrlParsee:true,
        useUnifiedTopology:true,
    })
    .then(() => console.log('Db connection is successful'))
    .catch((error) => {
        console.log("Db conection failed")
        console.error(error.message)
        process.exit(1) // Exit the process with a failure code
    })
}

module.exports = dbConnect