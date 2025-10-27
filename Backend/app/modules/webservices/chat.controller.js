const mongoose = require("mongoose");
const express = require("express");
const fs = require("fs");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const chatRoomRepo = require("chat/repositories/chat_room.repository");
const chatRepo = require("chat/repositories/chat.repository");
const userRepo = require("user/repositories/user.repository");
const attendingUsersRepo = require('../attending_user/repositories/attending_user.repository');

const mime = require('mime-types')

const mainJs = require("../../../everinvite");



class ChatController {
    constructor() {

    }



    /* @Method: createChatRoom
    // @Description: Create or fetch a chat room
    */
    async createChatRoom(req, res) {
        try {
            if (!_.has(req.body, "card_envelope_event_id") || (_.has(req.body, "card_envelope_event_id") && (_.isUndefined(req.body.card_envelope_event_id) || _.isNull(req.body.card_envelope_event_id) || _.isEmpty(req.body.card_envelope_event_id)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Event Id is required!" });
            };

            let chatRoomExists = await chatRoomRepo.getAllByField({ "card_envelope_event_id": mongoose.Types.ObjectId(req.body.card_envelope_event_id), "isDeleted": false });
            if (!_.isEmpty(chatRoomExists) && !_.isNull(chatRoomExists)) {
                return requestHandler.sendSuccess(res, "Chat Room fetched successfully.")(chatRoomExists[0]);
            } else {
                let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));
                let allAttendees = await attendingUsersRepo.getAllByField({ "card_envelope_event_id": mongoose.Types.ObjectId(req.body.card_envelope_event_id), "status": "Attend", "isRemovedFromEvent": false, "isDeleted": false });

                let userIds = [];

                req.body.card_envelope_event_id = req.body.card_envelope_event_id ? mongoose.Types.ObjectId(req.body.card_envelope_event_id) : null;
                req.body.created_by_user_id = user._id;
                req.body.chat_token = "chat" + (Date.now());

                userIds.push(user._id);
                if (!_.isEmpty(allAttendees)) {
                    for (let x = 0; x < allAttendees.length; x++) {
                        userIds.push(allAttendees[x].user_id);
                    }

                    req.body.participants = userIds;
                }


                const saveRoom = await chatRoomRepo.save(req.body);

                if (!_.isEmpty(saveRoom) && saveRoom._id) {
                    return requestHandler.sendSuccess(res, "Chat Room created successfully.")(saveRoom);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Unable to create chat room at this moment! Please try again later" });
                }
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    /* @Method: listOfChats
    // @Description: To get the list of chats from Room
    */
    async listOfChats(req, res) {
        try {
            if (!_.has(req.body, "chat_room_id") || (_.has(req.body, "chat_room_id") && (_.isUndefined(req.body.chat_room_id) || _.isNull(req.body.chat_room_id) || _.isEmpty(req.body.chat_room_id)))) {
                return requestHandler.sendError(req, res, { status: 404, message: "Please enter a valid Room Id!" });
            };

            if (!req.body.page_limit) {
                req.body.page_limit = 20;
            };

            if (!req.body.page_no) {
                req.body.page_no = 1;
            };

            let room_data = await chatRoomRepo.getByField({ "_id": mongoose.Types.ObjectId(req.body.chat_room_id), "isDeleted": false });

            req.body.chat_room_id = room_data?._id;

            let list_of_chats = await chatRepo.getListOfChats(req);

            if (!_.isEmpty(list_of_chats)) {
                return requestHandler.sendSuccess(res, "Chat list has been fetched successfully")(list_of_chats);
            } else {
                return requestHandler.sendSuccess(res, "No chats found!")([]);
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    /* @Method: saveChatAttachments
    // @Description: To save the chat attachments
    */
    async saveChatAttachments(req, res) {
        try {
            if (!_.has(req.body, "chat_room_id") || (_.has(req.body, "chat_room_id") && (_.isUndefined(req.body.chat_room_id) || _.isNull(req.body.chat_room_id) || _.isEmpty(req.body.chat_room_id)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Please enter a valid Room Id!" });
            };

            if (!_.has(req.body, "event_name") || (_.has(req.body, "event_name") && (_.isUndefined(req.body.event_name) || _.isNull(req.body.event_name) || _.isEmpty(req.body.event_name)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Please enter Event Name!" });
            };

            req.body.sender_id = req.user._id;
            let tokenUser = await userRepo.getById(mongoose.Types.ObjectId(req.body.sender_id));
            req.body.chat_room_id = mongoose.Types.ObjectId(req.body.chat_room_id);
            req.body.type = 'file';

            if (_.has(req, 'files')) {
                let attachments = [];
                if (req.files.length > 0) {
                    for (var i = 0; i < req.files.length; i++) {
                        if (req.files[i].fieldname == `files`) {
                            let fileName = req.files[i].filename;

                            attachments.push(fileName);
                        }
                    }
                    req.body.files = attachments;
                }
            }

            let saveRecord = await chatRepo.save(req.body);
            let details = await chatRepo.chatDetails(saveRecord._id);

            if (!_.isEmpty(saveRecord)) {

                mainJs.ioObject.sockets.emit(req.body.chat_room_id + "msg", details);     // Emitting to the receiver
                let chatRoom = await chatRoomRepo.getById(mongoose.Types.ObjectId(req.body.chat_room_id));


                // Notify all participants via email (excluding sender if necessary)
                if (chatRoom.participants?.length) {
                    const participantsToNotify = chatRoom.participants.filter(id => id.toString() !== tokenUser._id.toString());

                    const participantDetails = await Promise.all(
                        participantsToNotify.map(id => userRepo.getById(id))
                    );

                    const results = await Promise.allSettled(
                        participantDetails
                            .filter(p => p?.email)
                            .map(participant => {
                                const emailData = {
                                    'sender_name': tokenUser.fullName,
                                    'name': participant.fullName,
                                    'email': participant.email,
                                    'event_name': req.body.event_name.trim()
                                };

                                return mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, participant.email, `Event Chat Notification`, 'event-chat-file-notification', emailData);
                            })
                    );

                    // Optional: log any failures
                    results.forEach((result, i) => {
                        if (result.status === 'rejected') {
                            console.error(`Failed to send email to :- ${participantDetails[i].email}`, result.reason);
                        }
                    });
                }

                if (!_.isEmpty(chatRoom)) {
                    return requestHandler.sendSuccess(res, "Chat file saved successfully")(saveRecord);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Chat room not found. Something went wrong!" });
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Something went wrong! Please try again later" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    /* @Method: createPoll
   // @Description: Create a chat poll
   */
    async createPoll(req, res) {
        try {
            if (!_.has(req.body, "chat_room_id") || (_.isUndefined(req.body.chat_room_id) || _.isNull(req.body.chat_room_id) || _.isEmpty(req.body.chat_room_id))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Please enter a valid Room Id!" });
            }

            if (!_.has(req.body, "poll_options_arr")) {
                return requestHandler.sendError(req, res, { status: 400, message: "Options array is required!" });
            }

            if (!_.has(req.body, "event_name") || (_.has(req.body, "event_name") && (_.isUndefined(req.body.event_name) || _.isNull(req.body.event_name) || _.isEmpty(req.body.event_name)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Please enter Event Name!" });
            }

            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

            req.body.chat_room_id = mongoose.Types.ObjectId(req.body.chat_room_id);
            req.body.sender_id = user._id;
            req.body.type = "poll";
            req.body.poll_title = req.body.poll_title ? req.body.poll_title.trim() : "";


            req.body.poll_options = req.body.poll_options_arr.map(option => ({
                option: option,
                responded_users: []
            }));


            const savePoll = await chatRepo.save(req.body);
            if (!_.isEmpty(savePoll) && savePoll._id) {

                let chatDetails = await chatRepo.chatDetails(savePoll._id);

                mainJs.ioObject.sockets.emit(req.body.chat_room_id + "pollcreate", chatDetails);

                let chatRoom = await chatRoomRepo.getById(req.body.chat_room_id);

                // Notify all participants via email (excluding sender if necessary)
                if (chatRoom.participants?.length) {
                    const participantsToNotify = chatRoom.participants.filter(id => id.toString() !== user._id.toString());

                    const participantDetails = await Promise.all(
                        participantsToNotify.map(id => userRepo.getById(id))
                    );

                    const results = await Promise.allSettled(
                        participantDetails
                            .filter(p => p?.email)
                            .map(participant => {
                                const emailData = {
                                    'sender_name': user.fullName,
                                    'name': participant.fullName,
                                    'email': participant.email,
                                    'event_name': req.body.event_name.trim(),
                                    'poll_title': req.body.poll_title 
                                };

                                return mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, participant.email, `Event Chat Notification`, 'event-chat-poll-notification', emailData);
                            })
                    );

                    // Optional: log any failures
                    results.forEach((result, i) => {
                        if (result.status === 'rejected') {
                            console.error(`Failed to send email to :- ${participantDetails[i].email}`, result.reason);
                        }
                    });
                }

                return requestHandler.sendSuccess(res, "Poll has been created successfully.")(savePoll);
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Unable to create poll at this moment! Please try again later" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    }



};


module.exports = new ChatController()