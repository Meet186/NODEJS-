const express = require('express');
const router = express.Router();
const { getUser , getUserById, createUser, updateUser, deleteUser} = require('../controllers/user.js');

router.get('/api/users',getUser); 

router.get('/api/users/:id',getUserById);

router.post('/api/user', createUser);

router.patch('/api/users/:id', updateUser);

router.delete('/api/users/:id', deleteUser);


module.exports = router;