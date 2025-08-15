const express = require("express");
const app = express();
// require('./code/reqParameters')(app);
// require("./code/resParameters")(app);
// require("./code/resFromServer")(app , express);
// require("./code/templateEngine")(app , express)
require('./code/Contact-App/index')(app ,express)
const port = 3000;
app.listen(port, () => {
  console.log("server is runnning on port " + port);
});
