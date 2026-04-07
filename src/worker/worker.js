const { Worker } = require("bullmq");
const IORedis = require("ioredis");
const connectDB = require("../db/mongo");
const Job = require("../db/jobModel");

connectDB();

const connection = new IORedis({
  maxRetriesPerRequest: null
});

const worker = new Worker(
  "task-queue",
  async (job) => {
    const { number , mongoId } = job.data;

    // if (number === 5) {
    //     throw new Error("Forced failure");
    // }
    console.log("Processing:", number);
    await Job.findByIdAndUpdate(mongoId, {
        status: "processing"
    });
    // simulate heavy work
    await new Promise((res) => setTimeout(res, 3000));

    const result = number * number;

    console.log("Result:", result);
    console.log(`Processing: ${number} at ${new Date().toISOString()}`);
    await Job.findByIdAndUpdate(mongoId, {
        status: "completed",
        result
    });
    return result;
  },
  { 
    connection,
    concurrency:5
   }
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed",async (job, err) => {
    console.log(`Job ${job.id} failed: ${err.message}`);

  const { mongoId } = job.data;

  await Job.findByIdAndUpdate(mongoId, {
    status: "failed"
  });
});