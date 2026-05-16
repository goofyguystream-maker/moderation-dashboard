require("dotenv").config();

const express = require("express");

require("./bot");

const app = express();

app.get("/", (req, res) => {
    res.send("Dashboard Backend Online");
});

app.listen(3000, () => {
    console.log("Backend running on port 3000");
});