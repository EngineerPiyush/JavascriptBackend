// const express = require('express')
const path = require("path");
module.exports = (app, express) => {
  app.use(
    express.urlencoded({
      extended: true,
    })
  );
  app.use(express.static("public"));
  app.set("views", path.join(__dirname, "views"));
  app.set("view engine", "ejs");
  // app.get("/ejs", (req, res) => {
  //   const fruits = ['apple','banana','orange','mango']
  //   const information = [
  //     { name: "Arvind Yadav", age: 24 },
  //     { name: "Ashish Pandey", age: 25 },
  //     { name: "Piyush Dubey", age: 25 },
  //     { name: "Suraj chauhan", age: 25 },
  //     { name: "Saurabh Verma", age: 26 },
  //   ];
  //   res.render("about", {
  //     title: "Piyush Dubey ",
  //     age: 26,
  //     message: "",
  //     fruits,
  //     information
  //   });
  // });
  app.get("/form", (req, res) => {
    const message = null;
    res.render("form.ejs", { message });
  });
  app.post("/submit", (req, res) => {
    const name = req.body.name;
    const message = `Hello ${name} How are you ?`;
    // res.send(message);
    res.render("form", { message });
  });
  app.get("/home", (req, res) => {
    const information = [
      { name: "Arvind Yadav", age: 24 },
      { name: "Ashish Pandey", age: 25 },
      { name: "Piyush Dubey", age: 25 },
      { name: "Suraj chauhan", age: 25 },
      { name: "Saurabh Verma", age: 26 },
    ];
    res.render("home.ejs", { information });
  });
};
