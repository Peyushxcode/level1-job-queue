const axios = require("axios");

async function sendRequests() {
  for (let i = 1; i <= 10; i++) {
    axios.post("http://localhost:3000/task", {
      number: i
    });
  }
}

sendRequests();