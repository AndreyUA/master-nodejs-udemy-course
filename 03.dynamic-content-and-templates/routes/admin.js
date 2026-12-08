const path = require("path");

const express = require("express");

const router = express.Router();

const products = [];

router.get("/add-product", (_req, res, _next) => {
  res.sendFile(path.join(__dirname, "../views/add-product.html"));
});

router.post("/add-product", (req, res, _next) => {
  console.log("request body: ", req.body);

  products.push({ title: req.body.title });

  res.redirect("/");
});

exports.routes = router;
exports.products = products;
