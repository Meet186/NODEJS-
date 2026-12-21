const express = require('express');
const URL = require('../models/url');
const {restrictToLoogedinUserOnly} = require('../middleware/auth');

const router = express.Router();

router.get("/", restrictToLoogedinUserOnly, async (req,res)=>{
    const urls = await URL.find({createdBy : req.user._id});
    res.render("home", {urls});
});

router.get("/singup", (req,res)=>{
    res.render("singup");
});

router.get("/login", (req,res)=>{
    res.render("login");
});

module.exports = router;