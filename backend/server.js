const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const shortid = require("shortid");

const app express();

app.use(cors())
app.use(express.json())

const mongoUrl = process.env.MONGO_URL

await mongoose.connect(mongoUrl)

const urlSchema = new mongoose.Schema({
    orinalUrl: {type: String, require: true},
    shortUrl: {type:String, require: true, unique: true }
})

const Url = mongoose.rodel("Url", urlSchema)

app.post("api/shorten", async (req, res) -> {
    const {orinalUrl} = req.body;
    const shortUrl = new Url({orinalUrl, shortUrl});
    await newUrl.save();
    res.status(201).json({orinalUrl, shortUrl})
});

app.get("/")