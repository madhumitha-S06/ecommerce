const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000
  },
  {
    id: 2,
    name: "Mouse",
    price: 500
  }
];

// GET
app.get("/products", (req, res) => {
  res.json(products);
});

// POST
app.post("/products", (req, res) => {
  const product = {
    id: products.length + 1,
    name: req.body.name,
    price: req.body.price
  };

  products.push(product);
  res.json(product);
});

// DELETE
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  products = products.filter(
    product => product.id !== id
  );

  res.json({
    message: "Deleted Successfully"
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});