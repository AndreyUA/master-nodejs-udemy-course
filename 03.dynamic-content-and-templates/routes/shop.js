const path = require("path");

const express = require("express");

const adminData = require("./admin");

const router = express.Router();

router.get("/", (_req, res, _next) => {
  const products = adminData.products;
  res.render("shop", { products, docTitle: "Shop" });
});

module.exports = router;
