const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const User = new Schema({
    name: {type: String, required: [true, 'Required Name'], minlength: 3},
    phone: {type: String, required: [true, 'Required number'], minlength: [10, 'Minimum length is 10'], unique: [true, 'Mobile number already Given'] },
    password: {type: String, required: [true, 'Required password'], minlength: 8},
    created: {type: Date, default: Date.now},
}, {timestamps: true})

const UserModel = new mongoose.model('User', User);

module.exports = UserModel;