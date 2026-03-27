const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: {
    type: String,
    enum: ["student", "organizer", "admin"],
    default: "student"
  },
  status: {
    type: String,
    enum: ["pending", "approved"],
    default: function () {
      return this.role === "student" ? "approved" : "pending";
    }
  }
});

module.exports = mongoose.model("User", userSchema);