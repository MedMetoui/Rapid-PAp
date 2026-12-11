const express = require("express");
const path = require("path");


const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {

  res.sendFile(path.join(__dirname, "public", "index.html"));
});


const API_BASE = "https://myship.poste.tn/brp-v4/api/ipost";

app.post("/api/shipment", async (req, res) => {
  // TODO: Send req.body to the Poste shipment endpoint.
  res.status(501).json({ error: "Shipment route not implemented yet." });
});

app.get("/api/track", async (req, res) => {
  // TODO: Send req.query.num to the Poste tracking endpoint.
  res.status(501).json({ error: "Tracking route not implemented yet." });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Server running on port " + port));
