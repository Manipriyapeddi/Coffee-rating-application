const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const Coffee = require("./model");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.get("/seed", async (req, res) => {
  await Coffee.deleteMany();
  await Coffee.insertMany([
    { name: "Espresso", votes: 0 },
    { name: "Cappuccino", votes: 0 },
    { name: "Latte", votes: 0 }
  ]);
  res.send("Seeded");
});

app.get("/coffees", async (req, res) => {
  const data = await Coffee.find();
  res.json(data);
});

app.post("/vote/:id", async (req, res) => {
  const coffee = await Coffee.findById(req.params.id);
  coffee.votes += 1;
  await coffee.save();
  res.json(coffee);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
