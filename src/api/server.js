const express = require("express");
const jobQueue = require("../queue/queue");
const connectDB = require("../db/mongo");
const Job = require("../db/jobModel");

connectDB();

const app = express();
app.use(express.json());

app.post("/task", async (req, res) => {
    const { number } = req.body;
    const newJob = await Job.create({
        number,
        status:"pending"
    });

    const job = await jobQueue.add("square-task", {
        number,
        mongoId:newJob._id
    },{
        attempts:3
    });

    res.json({
        message: "Job added",
        jobId: job.id,
        mongoId: newJob._id
    });
});

app.get("/job/:id", async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    return res.status(404).json({ message: "Job not found" });
  }

  res.json(job);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});