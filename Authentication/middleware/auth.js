const {getuser} = require("../service/auth");
async function restrictToLoogedinUserOnly(req, res, next) {
    const sessionId = req.cookies.sessionId;
    if(!sessionId) {
        return res.redirect("/login");
    }
    const user = getuser(sessionId);
    if(!user) {
        return res.redirect("/login");
    }
    req.user = user;
    next();
} 

module.exports = {restrictToLoogedinUserOnly};