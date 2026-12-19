const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs');
const app = express();
const port = 3000;

// CONNECTION 
mongoose.connect('mongodb://localhost:27017/mydatabase', {
})
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Could not connect to MongoDB', err));

// SCHEMA
const userSchema = new mongoose.Schema({
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  email: { type: String, required: true,unique: true },
  gender: { type: String, required: true },
},{timestamps: true});

const User = mongoose.model('User', userSchema);

// middleware to parse JSON request bodies
app.use(express.json());

app.get('/api/users', (req, res) => {
  User.find()
    .then(users => res.send(users))
    .catch(err => res.status(500).send(err));
});

app.get('/api/users/:id', (req, res) => {
  User.findById(req.params.id)
    .then(user => {
      if (!user) {
        return res.status(404).send({ message: 'User not found' });
      }
      res.send(user);
    })
    .catch(err => res.status(500).send(err));
});

app.post('/api/user', async (req, res) => {
    const body = req.body || {};
    if(!body.first_name || !body.last_name || !body.email || !body.gender){
        return res.status(400).send({ message: 'Missing required fields' });
    }
   const new_user = await User.create({
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        gender: body.gender
    });
    const date = new Date().getDate() + '-' + (new Date().getMonth() + 1) + '-' + new Date().getFullYear();
    fs.writeFileSync('./users.txt', JSON.stringify({ ...new_user._doc, createdAt: date }, null, 2));
    console.log('New user created:', new_user);
    return res.status(201).send(new_user);
});

app.patch('/api/users/:id', (req, res) => {
  User.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then(user => {
      if (!user) {
        return res.status(404).send({ message: 'User not found' });
      }
      res.send(user);
    })
    .catch(err => res.status(500).send(err));
    fs.writeFileSync('./MOCK_DATA.json', JSON.stringify(users, null, 2));
    res.status(200).send(users[userIndex]);
  }
);

app.delete('/api/users/:id', (req, res) => {
  User.findByIdAndRemove(req.params.id)
    .then(user => {
      if (!user) {
        return res.status(404).send({ message: 'User not found' });
      }
      res.send({ message: 'User deleted successfully' });
    })
    .catch(err => res.status(500).send(err));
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