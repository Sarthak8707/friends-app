import express from "express";
import mongoose from "mongoose";
import FriendModel from "./models/Friends.js";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/tutorialmern?readPreference=primary&appname=MongoDB%20Compass&ssl=false",
     { useNewUrlParser: true }
)

app.post("/create", async (req, res) => {
    const name=req.body.name;
    const age=req.body.age;
    const friend = new FriendModel({name: name, age: age});
    await friend.save();
    res.send("inserted data") 
})

app.get("/read", async(req, res) => {
    const result = await FriendModel.find();
    res.send(result);
})

app.delete("/remove", async(req, res) => {
    const id = req.body.id; 
    console.log(id)
     const deleted = await FriendModel.findByIdAndDelete(id);
      res.json(deleted);
})

app.put("/update", async(req, res) => {
    const {id, age} = req.body;
    await FriendModel.findByIdAndUpdate(id, {age: age}, {new: true})
    return res.json({success: true})
})

app.listen(3001, () => {
    console.log("Server running on port 3001")
})