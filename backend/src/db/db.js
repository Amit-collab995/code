import mongoose from "mongoose";


async function connectDB() {
    mongoose.connect("mongodb://localhost:27017/firstdb")
    .then(() => {
        console.log("Connected to mongoDB");
        
    })
    .catch((err) => {
        console.log("Error connecting to mongodb");
        
    })
}

export default connectDB;