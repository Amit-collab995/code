import connectDB from "./src/db/db.js";
import app from "./src/index.js";




connectDB();
app.listen(3000, () => {
    console.log("Server is running on port 3000");
    
})