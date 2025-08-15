// way to crate a route and passing parameters in diffrent ways 

module.exports = (app) => {
  app.get("/", (req, res) => {
    res.send("this is the home page");
  });

  app.get("/user:id", (req, res) => {
    res.send("this is user route with id is " + req.params.id);
  });

  app.get("/user:id/name:name", (req, res) => {
    res.send(req.params);
  });

  app.get("/user/:userid-:username", (req, res) => {
    res.send(req.params);
  });

  // sending data from url through question mark means using query
  app.get("/search", (req, res) => {
    // localhost:3000/search?name=piyush&&designation=software engineer
    // res.send(req.query);
    const name = req.query.name;
    const designation = req.query.designation;
    res.send(`Username is ${name} and user designation is ${designation}`);
  });
};
