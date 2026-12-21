const sessionIdToUserIdMap = new Map();

function setuser(id,user){
    sessionIdToUserIdMap.set(id,user);
}

function getuser(id){
    return sessionIdToUserIdMap.get(id);
}

module.exports = {setuser,getuser};