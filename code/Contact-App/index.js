// you need to learn mongodb concept to understand the database related thing
const path = require("path");
const mongoose = require("mongoose");
const Contact = require("./model/contacts.models");

mongoose.connect("mongodb://127.0.0.1:27017/contacts-crud").then(() => {
  console.log("database connected");
});
module.exports = (app, express) => {
  app.use(express.static("public"));
  app.use(
    express.urlencoded({
      extended: true,
    })
  );
  app.set("views", path.join(__dirname, "..", "views"));
  app.set("view engine", "ejs");
  app.get("/", async (req, res) => {
    const contacts = await Contact.find();
    res.render("contact-app/home", { contacts });
  });
  app.get("/add-contact", (req, res) => {
    res.render("contact-app/add-contact");
  });
  app.post("/add-contact", async (req, res) => {
    // const contact = await Contact.insertOne({
    //   first_name: req.body.firstName,
    //   last_name: req.body.lastName,
    //   email: req.body.email,
    //   phone: req.body.phone,
    //   address: req.body.address,
    // });
    // if the name of form field and database field name are same then we can use
    // mongoose.create method to short our query
    await Contact.create(req.body);
    res.redirect("/");
  });
  app.get("/show-contact/:id", async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    // const contact = await Contact.findOne({_id: req.params.id})
    res.render("contact-app/show-contact", { contact });
  });
  app.post("/show-contact/:id", (req, res) => {
    res.render("contact-app/show-contact");
  });
  app.get("/update-contact/:id", async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    res.render("contact-app/update-contact", { contact });
  });
  app.post("/update-contact/:id", async (req, res) => {
    // await Contact.findByIdAndUpdate(req.params.id, req.body);
    // if the form field and body data are not shame then below method will work
    const { first_name, last_name, email, phone, address } = req.body;
    await Contact.findByIdAndUpdate(req.params.id, {
      first_name,
      last_name,
      email,
      phone,
      address,
    });
    res.redirect("/");
  });
  app.get("/delete-contact/:id", async (req, res) => {
    // Using GET for destructive actions (like delete) violates RESTful principles.
    // It can lead to accidental deletions—for example, if a search engine or browser preloads the link.
    // It’s less secure and harder to protect against CSRF (Cross-Site Request Forgery).
    await Contact.findByIdAndDelete(req.params.id);
    res.redirect("/");
  });
};
