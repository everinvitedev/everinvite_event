const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');


const chatRoomSchema = new Schema({
    card_envelope_event_id: { type: Schema.Types.ObjectId, ref: 'Card_envelope_event', default: null, index: true },
    created_by_user_id: { type: Schema.Types.ObjectId, ref: "User", index: true, sparse: true },
    participants: [{ type: Schema.Types.ObjectId, ref: "User", index: true, sparse: true }],
    chat_token: { type: String, default: '', index: true, sparse: true },
    isBlocked: { type: Boolean, default: false, enum: [true, false], index: true },
    isDeleted: { type: Boolean, default: false, enum: [true, false], index: true },
}, { versionKey: false, timestamps: true });


chatRoomSchema.plugin(mongooseAggregatePaginate);

module.exports = mongoose.model('Chat_room', chatRoomSchema);