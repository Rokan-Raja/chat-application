import * as mongoose from 'mongoose';
export const User = new mongoose.Schema({
    name: {type: String, required: [true, 'Required Name'], minlength: 3},
    phone: {type: String, required: [true, 'Required number'], minlength: [10, 'Minimum length is 10'], unique: [true, 'Mobile number already Given'] },
    password: {type: String, required: [true, 'Required password'], minlength: 8},
    token: String,
    key: { type: String, required: [true, 'Secrect Key Must'] },
    status: String,
    connection_id: String,
}, {timestamps: true});