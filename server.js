const express = require("express");
const { v4: uuid } = require("uuid");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

const filePath = path.join(__dirname, "stdDetails", "data.json");

//read
app.get("/", (req, res) => {
  const readfile = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  res
    .status(200)
    .json({ message: " fetched students details", stdData: readfile });
});

//create
app.post("/addstd", (req, res) => {
  let readfile = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  const newstd = { id: uuid(), name: "raj", department: "aiml", cgpa: "9" };
  readfile.push(newstd);
  const writefile = fs.writeFileSync(filePath, JSON.stringify(readfile));
  res.status(201).json({ message: "added student details", stdData: newstd });
});

//update
app.put("/students/:id", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  const check = data.find((x) => x.id == req.params.id);
  if (check) {
    for (let v of data) {
      if (v.id == req.params.id) {
        v.name = req.body.name;
        v.department = req.body.department;
        v.cgpa = req.body.cgpa;
      }
    }
  }
  fs.writeFileSync(filePath, JSON.stringify(data));
  res.status(200).json({ message: "updated student records", stdData: data });
});

//delete
app.delete("/students/:id", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  const check = data.find((item) => item.id == req.params.id);
  if (check) {
    const removedData = data.filter((item) => item.id !== req.params.id);
    fs.writeFileSync(filePath, JSON.stringify(removedData));
    res.status(200).json({ message: "removed student", stdData: removedData });
  } else {
    res.status(404).json({ message: " student not found", stdData: data });
  }
});

//filter
app.get("/deletestd", (req, res) => {
  res.status(204).json({ message: "filtered students " });
});

app.listen(3000, () => {
  console.log("running");
});
