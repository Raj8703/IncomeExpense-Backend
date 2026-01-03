const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/transactions", require("./routes/transactionRoutes"));

const port = process.env.PORT;
const mongodbUrl = process.env.MONGO_URL;

mongoose
  .connect(mongodbUrl)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
