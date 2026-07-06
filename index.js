const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

// middleware
app.use(cors());
app.use(express.json());

const books = [
  { id: 0, name: "Bangla", totalPage: 220 },
  { id: 1, name: "English", totalPage: 200 },
  { id: 3, name: "Math", totalPage: 250 },
];

app.get("/", (req, res) => {
  res.send("server working properly");
});

app.get("/books", (req, res) => {
  res.send(books);
});

app.post("/books", (req, res) => {
  console.log("after data add", req.body);

  const newBook = req.body;
  newBook.id = books.length + 1;

  books.push(newBook);
  res.send(newBook);
});

app.listen(PORT, () => {
  console.log(`server run PORT: ${PORT}`);
});
