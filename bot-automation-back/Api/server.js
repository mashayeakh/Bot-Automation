import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

// test route
app.get("/", (req, res) => {
    res.send("Bot Automation Backend Running");
});

//testing with chainging route
app.get("/test", (req, res) => {
    console.log("TEST ROUTE HIT");
    res.send("TEST ROUTE RESPONSE");
})

// connect db and start server
// const startServer = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_URI, {
//             useNewUrlParser: true,
//             useUnifiedTopology: true,
//         });
//         console.log("MongoDB Connected");
//         app.listen(5000, () => console.log("Server running on port 5000"));
//     } catch (err) {
//         console.error("Error:", err);
//     }
// };

// startServer();

app.listen(5000, () => console.log("Server running on port 5000"));
