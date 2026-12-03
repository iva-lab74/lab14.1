const express = require('express');
//our router
const router = express.Router();

const User = require('../models/User');

//registration route
router.post('/register', async (req, res) => {
    const { username, email, password } = req.body;

    //check if already register
    const existing = await User.findOne({ email });
    if (existing) {
        return res.status(400).json({ message: 'User already exists' });
    }

    //creating and saving
    const user = await User.create({ username, email, password });
    res.status(201).json({
        //no password
        _id: user._id, username: user.username, email: user.email
    });
});

//export
module.exports = router;