const mongoose = require('mongoose')

const connectDB = async () => {
  try {
    console.log('URI:', process.env.MONGO_URI)

    await mongoose.connect(process.env.MONGO_URI, {
      family: 4
    })

    console.log('MongoDB connected')
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}

module.exports = connectDB