const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');


const chatSchema = new Schema({
    chat_room_id: { type: Schema.Types.ObjectId, default: null, ref: 'Chat_room', index: true, sparse: true },
    sender_id: { type: Schema.Types.ObjectId, default: null, ref: 'User', index: true, sparse: true },
    message: { type: String, default: '', index: true, sparse: true },
    type: { type: String, default: 'text', enum: ['file', 'text', 'poll'], index: true, sparse: true },
    files: { type: Array },
    poll_title: { type: String, default: '', index: true, sparse: true },
    poll_options: [{
        option: { type: String, default: '', index: true, sparse: true },
        responded_users: [{ type: Schema.Types.ObjectId, default: null, ref: 'User', index: true, sparse: true }]
    }],
    isDeleted: { type: Boolean, default: false, enum: [true, false], index: true },
}, { versionKey: false, timestamps: true });

chatSchema.plugin(mongooseAggregatePaginate);


module.exports = mongoose.model('Chat', chatSchema);