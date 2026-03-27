const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");

const adminRoutes = require("./routes/adminRoutes");
const eventRoutes = require("./routes/eventRoutes");

const registrationRoutes = require("./routes/registrationRoutes");

dotenv.config();

const app = express();



app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/events", eventRoutes);

app.use("/api/registration", registrationRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Server is running ");
});

// connect DB
mongoose.connect(process.env.DB_URL)
.then(() => console.log("DB Connected"))
.catch(err => console.log(err));

// start server
app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:3000`);
});