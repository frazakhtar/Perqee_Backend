const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const UsersModel = require("./models/Users");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/users");

app.post("/login", (req, res) => {
  const { email, password } = req.body;
  console.log(email, password);
  UsersModel.findOne({ email: email }).then((user) => {
    if (user) {
      if (user.password === password) {
        res.json("You have successfully loggedIn");
      } else {
        res.json("password is incorrect");
      }
    } else {
      res.json("the email is not registered");
    }
  });
});
app.post("/register", (req, res) => {
  UsersModel.create(req.body)
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});

app.listen(4000, () => {
  console.log("Hello from backend on 4000 port");
});
