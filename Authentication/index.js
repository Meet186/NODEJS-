const express = require('express');
const connectDB = require('./connection');
const path = require('path');
const staticRoutes = require('./routes/staticRouter');
const urlRoutes = require('./routes/url');
const userRoutes = require('./routes/user');
const cookieParser = require("cookie-parser")
const {restrictToLoogedinUserOnly} = require("./middleware/auth")
const app = express();
const PORT = 8001;

const URL = require('./models/url');

connectDB();
app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));

app.use(express.json());
app.use(express.urlencoded({extended : false}));
app.use(cookieParser())

app.use("/url", restrictToLoogedinUserOnly,urlRoutes);
app.use("/",staticRoutes);
app.use("/user", userRoutes);


app.get("/:shortId",async (req,res)=>{
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId : shortId,
     },
     {$push : {visitHistory : {timestamp : Date.now()}}},
)
    if (!entry) {
        return res.status(404).json({error : "Short URL not found"});
    }
res.redirect(entry.redirectURL);
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
