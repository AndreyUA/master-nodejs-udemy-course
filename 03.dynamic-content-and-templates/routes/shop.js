const path = require("path");

const express = require("express");

const adminData = require("./admin");

const router = express.Router();

router.get("/", (_req, res, _next) => {
  console.log("admin data --> ", adminData.products);
  // res.sendFile(path.join(__dirname, "../views/shop.html"));
  res.render('shop');
});

module.exports = router;
