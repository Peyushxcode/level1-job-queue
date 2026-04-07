const { Queue } = require("bullmq");
const IORedis = require("ioredis");

const connection = new IORedis({
  maxRetriesPerRequest: null
});

const jobQueue = new Queue("task-queue", {
  connection
});

module.exports = jobQueue;