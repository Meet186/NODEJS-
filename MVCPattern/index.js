const express = require('express');
const connectToDatabase = require('./connection');
const userRouter = require('./routes/user');
const logRequest = require('./middleware');
const app = express();
const port = 3000;

// CONNECTION 
connectToDatabase();
// middleware to parse JSON request bodies
app.use(express.json());
// ROUTES
app.use(userRouter);
// MIDDLEWARE
app.use(logRequest('log.txt'));

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});