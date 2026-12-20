const express = require('express');
const urlRoutes = require('./routes/url');
const connectDB = require('./connection');
const app = express();
const PORT = 8001;
const URL = require('./models/url');

connectDB();
app.use(express.json());

app.use("/url", urlRoutes);

app.get("/:shortId",async (req,res)=>{
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId : shortId,
     },
     {$push : {visitHistory : {timestamp : Date.now()}}},
)
res.redirect(entry.redirectURL);
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
