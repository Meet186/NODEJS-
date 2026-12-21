const USER = require("../models/user");
const {v4 : uuidv4} = require("uuid");
const {setuser,getuser} = require("../service/auth");
async function handleUserSingup(req, res) { 
    const {username, email, password} = req.body;
    if(!username || !email || !password) {
        return res.status(400).json({error: "All fields are required"});
    }
    await USER.create({name: username, email, password});
    return res.render("home");
};

async function handleUserlogin(req, res) { 
    const {email, password} = req.body;
    const user = await USER.findOne({email,password});
    if(!user) {
       return res.render("login", {error: "Invalid email or password"});
    }
    const sessionId = uuidv4();
    setuser(sessionId, user);
    res.cookie("sessionId", sessionId, {httpOnly: true});

    return res.render("home");
    // Add login logic here

};



module.exports = {handleUserSingup,handleUserlogin};