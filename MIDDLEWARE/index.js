const express = require('express');
const app = express();
const port = 3000;

// middleware to parse JSON request bodies
app.use(express.json());

// coustom middleware to log request details
app.use((req, res, next) => {
  console.log(` ${new Date().toISOString()} ${req.method} ${req.url}\n`);
  next();
});

app.use((req, res, next) => {
 console.log("this is a custom middleware function that runs for every request");
  next();
});

app.get('/api/user', (req, res) => {
  res.send("Hello, this is a sample API endpoint!");
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

