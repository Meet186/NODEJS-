const express = require('express');
const users = require('./MOCK_DATA.json');
const fs = require('fs');
const app = express();
const port = 3000;

// middleware to parse JSON request bodies
app.use(express.json());

app.get('/api/users', (req, res) => {
  res.send(users);
});

app.get('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);  
  res.send(user);
});

app.post('/api/users', (req, res) => {
  const newUser = req.body;
  users.push({...newUser, id: users.length + 1 });
  fs.writeFileSync('./MOCK_DATA.json', JSON.stringify(users, null, 2));
  res.status(201).send(newUser);
});

app.patch('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const updatedUser = req.body;
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex !== -1) {
    users[userIndex] = { ...users[userIndex], ...updatedUser };
    fs.writeFileSync('./MOCK_DATA.json', JSON.stringify(users, null, 2));
    res.status(200).send(users[userIndex]);
  } else {
    res.status(404).send({ message: 'User not found' });
  }
});

app.delete('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      users.splice(userIndex, 1);
      fs.writeFileSync('./MOCK_DATA.json', JSON.stringify(users, null, 2));
      res.status(200).send({ message: 'User deleted successfully' });
    } else {
      res.status(404).send({ message: 'User not found' });
    }
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});