const path = require("path");
module.exports = (app) => {
  app.set("views", path.join(__dirname, "views"));
  app.set("view engine", "ejs");
  app.get("/", (req, res) => {
    // res.send("<h1>This is Home Page</h1>");
    res.send({
      name: "Piyush",
      age: "26",
    });
    // res.send([
    //     "piyush" , "arvind" , "ashish"
    // ])
    // res.json([
    //   { name: "piyush", age: 26 },
    //   { name: "ashish", age: 26 },
    //   { name: "arvind", age: 25 },
    // ]);
  });
  // app.get("/about", (req, res) => {
  //   res.redirect("https:/www.google.com");
  // });
  // app.get("/about", (req, res) => {
  //   res.redirect(301, "https:/www.google.com");
  // });
  // app.get("/about", (req, res) => {
  //   res.redirect(302, "https:/www.google.com");
  // });
  // app.get("/about", (req, res) => {
  //   res.redirect("..");
  // });
  app.get("/user", (req, res) => {
    res.render("user"); // rendering html file through ejs tremplate engine
  });
  // app.get("/download", (req, res) => {
  //   res.download("C:/Users/indisoft/Music/PiyushResume.pdf", "MernDev.pdf");
  // });
  // app.get('/download',(req,res)=>{
  //    res.sendFile(path.join(__dirname,".." ,"files/PiyushResume.pdf"));
  // })
  // app.get("/end",(req,res)=>{
  //    res.write('this is for testing purpose  ')
  //    res.end('response ends here')
  //    res.send("<h1>This will not work</h1>")
  // }
  app.get("/sendstatus",(req,res)=>{
    // res.sendStatus(404);
    // res.sendStatus(200);
    // console.log(res.headersSent);
    // res.status(200).send("It's ok")
    //  console.log(res.headersSent);
     res.set('custom-varible', 'Piyush')
     console.log(res.get('custom-varible'))
     res.send("Headre Set")
  })
};
