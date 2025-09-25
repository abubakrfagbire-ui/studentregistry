const mongoose = require('mongoose');       
const Student =("../model/studentModel");

const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () => {
      console.log('MongoDB connected successfully');
    });
    await mongoose.connect(`${process.env.MONGO_URI}/
        StudentRegistry`)
    } catch (err) {
      console.error('Error.message');
      process.exit(1);
    }
  }
module.exports = connectDB;

   