const express = require('express');
//our router
const router = express.Router();
//for successful log in
const jwt = require('jsonwebtoken');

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

//login, make sure login is correct
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
        return res.status(400).json({ message: 'Incorrect email or password.' });
    }

    //check the pass
    const ok = await user.isCorrectPassword(password);
    if (!ok) {
        return res.status(400).json({ message: 'Incorrect email or password.' });
    }

    //jwt
    const token = jwt.sign(
        { _id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({
        token,
        user: { _id: user._id, username: user.username, email: user.email }
    });
});




//export
module.exports = router;