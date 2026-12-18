const express = require('express');
const app = express();
const port = 3000;

// middleware to parse JSON request bodies
app.use(express.json());

app.get('/api/users', (req, res) => {
  res.setHeader('myName', 'Meet'); // always add X to the coustom header name
  res.send("List of users");
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});