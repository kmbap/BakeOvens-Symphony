import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json()); //middleware

app.get("/getName", (req, res) => {
  var name = "Rysa";
  res.status(200).json(name);
});

app.post("/login", (req, res) => {
  var { username, password } = req.body; //restructuring
  if (username == "kmbap" && password == "pass123") {
    res.status(200).json({
      message: "Logged in successfully!",
      status: "Success",
    });
  } else {
    res.status(403).json({
      message: "Invalid username or password!",
      status: "Failed",
    });
  }
});

app.listen(PORT, () => {
  //pseudocode
  //get -> fetch, name var name="Rysa"
  //post -> logic, if username="kmbap", password="pass123" alert login successful

  console.log(`Server is running on PORT: ${PORT}`);
});
