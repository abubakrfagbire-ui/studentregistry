const mongoose = require('mongoose');

const connectDB = async () => {
try{
    await mongoose.connect('mongodb://localhost:27017/school', {
        useNewUrlParser: true,
        useUnifiedTopology: true
    });
    console.log('MongoDB connected sucessfully');
}   catch (error) {
    console.error("mongoDB connection error");
    process.exit(1);
}
};
module.exports = connectDB;
   