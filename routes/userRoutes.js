const express = require('express');
const router = express.Router();
const {createUser, getUser, getAllUsers, updateUser, deleteUser} = require('../controls/userControls.js');
const checkApiCall = require('../middleware/authMiddleware.js');

router.post('/createUser', createUser);

router.get('/getAllUsers', getAllUsers);

router.get('/getUser/:id', getUser);

router.put('/updateUser/:id', updateUser);

router.delete('/deleteUser/:id', deleteUser);

module.exports = router;