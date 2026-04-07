const IORedis = require("ioredis");

const redis = new IORedis();

async function test() {
  await redis.set("test", "working");
  const value = await redis.get("test");
  console.log(value);
}

test();