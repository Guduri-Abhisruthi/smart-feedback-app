const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 👇 PASTE YOUR MONGODB STRING HERE
mongoose.connect(
  "mongodb+srv://Abhisruthi:Abhi1234@cluster0.vaypc8l.mongodb.net/smartFeedbackDB?retryWrites=true&w=majority"
)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// test route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.post("/submit-feedback", async (req, res) => {
  const feedback = req.body;
  const Feedback = mongoose.model("Feedback", new mongoose.Schema({}, { strict: false }));
  await Feedback.create(feedback);
  res.json({ message: "Feedback saved" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
