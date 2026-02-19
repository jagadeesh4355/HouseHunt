require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const connectionOfDb = require("./config/connect"); // check name carefully

const app = express();

////// CONNECT TO DATABASE ///////
connectionOfDb();

////// PORT ///////
const PORT = process.env.PORT || 5001;

////// MIDDLEWARE ///////
app.use(express.json());

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"]
}));

////// STATIC FILES ///////
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

////// ROUTES ///////
app.use("/api/user", require("./routes/userRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/owner", require("./routes/ownerRoutes"));

////// TEST ROUTE (VERY IMPORTANT) ///////
app.get("/", (req, res) => {
  res.send("API is running...");
});

////// START SERVER ///////
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

////// ERROR HANDLING ///////
process.on("uncaughtException", (err) => {
  console.log("Error:", err);
});