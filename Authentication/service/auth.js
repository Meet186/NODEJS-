
// STATEFULL 

// const sessionIdToUserIdMap = new Map();

// function setuser(id,user){
//     sessionIdToUserIdMap.set(id,user);
// }

// function getuser(id){
//     return sessionIdToUserIdMap.get(id);
// }

// STATE LESS 
const jwt = require("jsonwebtoken");
const secrete = "MEET$%&@^*^(*&(@)("

function setuser(user){
    const payload = {
        _id : user._id,
        email : user.email
    }
    return jwt.sign(payload,secrete);
}

function getuser(token){
    if(!token) return null;
    try {
        return jwt.verify(token,secrete);
    } catch (error) {
        return null;
    }
}


module.exports = {setuser,getuser};