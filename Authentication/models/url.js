const mongoosee = require('mongoose');

const urlSchema = new mongoosee.Schema({
    shortId : {
        type : String,
        required : true,
        unique : true,
    },
    redirectURL : {
        type : String,
        required : true,
    },
    visitHistory : [{timestamp : {type : Number}}],
    createdBy : {
        type : mongoosee.Schema.Types.ObjectId,
        ref : "users"
    }
},{timestamps : true});

const URL = mongoosee.model('URL', urlSchema);

module.exports = URL;