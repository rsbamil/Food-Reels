const mongoose = require("mongoose");

function connectDb() {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("mongoDb connected");
    })
    .catch((err) => {
      console.log("MongoDB connection error", err);
    });
}

module.exports = connectDb;
