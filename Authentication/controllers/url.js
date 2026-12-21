const {nanoid} = require('nanoid');
const URL = require('../models/url');
async  function handleGenerateShortUrl(req, res) {
    const shortId = nanoid(8);
    const body = req.body;
    if(!body.url) return res.status(400).json({error : "URL is required"});
    await URL.create({
        shortId : shortId,
        redirectURL : req.body.url,
        visitHistory : [],
        createdBy : req.user._id,
    });
    res.render("home", {id : shortId});
 };

 async function handleGetAnalytics(req,res){
    const shortId = req.params.shortId;
    const entry = await URL.findOne({shortId : shortId});
    if(!entry) return res.status(404).json({error : "Short URL not found"});
    return res.json({analytics : entry.visitHistory.length,
        analyticsData : entry.visitHistory.map((item)=>({timestamp : item.timestamp}))
    });

}

 module.exports = {handleGenerateShortUrl, handleGetAnalytics};