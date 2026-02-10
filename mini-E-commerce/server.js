import express from "express";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";


const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.use(express.static("public"));


app.use(bodyParser.urlencoded({ extended: true }));


const products = JSON.parse(fs.readFileSync("./data/products.json", "utf-8"));

app.get("/", (req, res) => {
  res.render("index", { products });
});

app.post("/cart", (req, res) => {
  const selectedIds = req.body.items || [];
  const cartItems = products.filter(p => selectedIds.includes(p.id.toString()));
  const total = cartItems.reduce((sum, p) => sum + p.price, 0);
  res.render("cart", { cartItems, total });
});
app.get("/cart", (req, res) => {
  res.render("cart", { cartItems: [], total: 0 });
});

app.get("/success", (req, res) => {
  res.render("success");
});


app.get("/about", (req, res) => {
  res.render("about");
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
