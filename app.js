const express = require('express');
const app = express();
const port = 3000;

const path = require('path');
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");


const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

app.get('/', (req, res) => {
  res.render('index', { title: 'Mini Message Board', messages: messages });
});

app.get("/new", (req, res) => {
  res.render("form", { title: "New Message" });
});

app.use(express.urlencoded({ extended: true }));

app.post("/new", (req, res) => {
  const { messageUser, messageText } = req.body;
  const newMessage = {
    user: messageUser,
    text: messageText,
    added: new Date()
  };
  messages.push(newMessage);
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});

module.exports = app;