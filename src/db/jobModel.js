const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  jobId: String,
  number: Number,
  result: Number,
  status: String
});

module.exports = mongoose.model("Job", jobSchema);