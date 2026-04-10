const express = require("express");

const app = express();

const port = 3000;
app.get("/", (req, res) => {
  res.send(`<h1>Welcome to the Trello API</h1>`);
});
app.listen(port, () => {
  console.log(`Hello HongThaiDev => http://localhost:${port}`);
});
