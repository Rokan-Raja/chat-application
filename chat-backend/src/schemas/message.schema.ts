import * as mongoose from 'mongoose'; 
export const Message = new mongoose.Schema({
    sender_id: {type: String, required: [true, 'sender_id is required']},
    receiver_id: {type: String, required: [true, 'reciver_id is required']},
    message: {type: String, required: [true, 'message is required']},
    is_read: {type: Boolean, default: false}
}, {timestamps: true}) 