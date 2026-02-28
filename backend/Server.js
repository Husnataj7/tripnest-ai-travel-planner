const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const travelRoutes = require("./routes/travelRoutes");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api/travel", travelRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});