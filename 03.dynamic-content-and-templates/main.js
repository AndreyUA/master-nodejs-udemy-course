const path = require("path");

const express = require("express");
const bodyParser = require("body-parser");

const adminRoutes = require("./routes/admin");
const shopRoutes = require("./routes/shop");

const app = express();

app.set("view engine", "pug");
app.set("views", "views"); // default value but was mentioned explicity in edu purposes

app.use(bodyParser.urlencoded());
app.use(express.static(path.join(__dirname, "public")));

app.use("/admin", adminRoutes.routes);
app.use(shopRoutes);

app.use("/", (_req, res, _next) => {
  res.status(404).sendFile(path.join(__dirname, "/views/not-found.html"));
});

app.listen(3_000);
