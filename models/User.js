const mongoose = require('mongoose');

//hash passwords
const bcrypt = require('bcrypt');

//schema
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
});
//hide the password before saving
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();

    //hidden
    this.password = await bcrypt.hash(this.password, 10);
    //continue
    next();
});