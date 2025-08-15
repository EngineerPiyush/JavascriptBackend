module.exports = (app, express) => {
  app.use(express.json()); // this middleware tells that below this statement we can send the json data
  app.use(express.urlencoded({ extended: false })); // this middle ware tells that now we can send the
  //   url encoded data too below this line means we can send form data also
  //   app.post("/test", (req, res) => {
  //     res.send(req.body);
  //   });
  //   app.get("/host", (req, res) => {
  //     //  res.send(req.hostname)
  //     //   res.send(req.ip)
  //     //   res.send(req.ips) // if our server have loadbalancing means associated with multiple ips..
  //     // but these two requests commands will work on server not on localhost to get desired response
  //     // res.send(req.method);
  //     // res.send(req.originalUrl);
  //     // res.send(req.protocol);
  //     // res.send(req.secure);
  //        res.send(req.route)
  //   });
  //   app.get("/host/:userid", (req, res) => {
  //     res.send(req.route);
  //   });
  //   app.get("/reqmethods", (req, res) => {
  //     if (req.accepts("html")) res.send("<h1>Hello Html</h1>");
  //     else if (rq.accepts("json")) res.send({ message: "Hello Json" });
  //     else if (req.accepts("xml")) res.send("<message>Hello XML</message>");
  //     else res.send("content type not supported");
  //   });
  //   app.get("/reqmethods", (req, res) => {
  //     // res.send(req.headers);
  //     // res.send(req.headers.accept);
  //     res.send(req.get('connection'));
  //   });
  app.post("/reqmethods", (req, res) => {
    if (req.is("application/json")) res.send("Valid json");
    else if (req.is("text/html")) res.send("Html Data");
    else res.send("Unsupported Content type");
  });
};
