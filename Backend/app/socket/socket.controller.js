const mainJs = require("../../everinvite");
const io = mainJs.ioObject;

const roleRepo = require('../modules/role/repositories/role.repository');
const userRepo = require('../modules/user/repositories/user.repository');
const chatRoomRepo = require('../modules/chat/repositories/chat_room.repository');
const chatRepo = require('../modules/chat/repositories/chat.repository');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const fs = require('fs');






io.on('connection', async (socket) => {
    console.log((' A user has connected'));


    // userId made global for all socket events
    async function getUserId(socket) {
        return new Promise((resolve, reject) => {
            jwt.verify(socket.handshake.headers['x-access-token'], process.env.JWT_SECRET, (err, verifiedJwt) => {
                // if (err) {
                //     console.log("JWT Error --->", err.message);
                //     // return reject(err);
                // }
                resolve(verifiedJwt.id);
            });
        });
    }


    let userId = '';

    try {
        userId = await getUserId(socket);
        console.log("Decoded User ID:", userId);
    } catch (err) {
        console.log("Token verification failed:", err.message);
    }



    socket.on("send_message", async (data) => {
        try {
            let tokenUser;
            if (userId && userId !== "" && userId !== null) {
                tokenUser = await userRepo.getById(mongoose.Types.ObjectId(userId));
            } else {
                tokenUser = await userRepo.getById(mongoose.Types.ObjectId(data.user_id));
            }

            let roomData = await chatRoomRepo.getById(mongoose.Types.ObjectId(data.chat_room_id));
            if (!roomData) throw new Error("Chat room not found.");

            let saveChat;
            let chatDetails;

            saveChat = await chatRepo.save({
                'sender_id': tokenUser._id,
                'chat_room_id': roomData._id,
                'message': data.message
            });

            chatDetails = await chatRepo.chatDetails(saveChat._id);

            if (saveChat && saveChat._id) {
                io.emit(data.chat_room_id + "msg", chatDetails);
            }


            // Notify all participants via email (excluding sender if necessary)
            if (roomData.participants?.length) {
                const participantsToNotify = roomData.participants.filter(id => id.toString() !== tokenUser._id.toString());

                const participantDetails = await Promise.all(
                    participantsToNotify.map(id => userRepo.getById(id))
                );

                await Promise.all(
                    participantDetails.map(participant => {
                        if (!participant?.email) return;
                        
                        const emailData = {
                            'sender_name': tokenUser.fullName,
                            'name': participant.fullName,
                            'email': participant.email,
                            'message': data.message,
                            'event_name': data.event_name
                        };

                        return mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, participant.email, `Event Chat Notification`, 'event-chat-notification', emailData);
                    })
                );
            }

        } catch (err) {
            console.log("ERROR in send message event: ", err);
        }
    });



    socket.on("send_poll_response", async (data) => {
        try {
            if (!mongoose.Types.ObjectId.isValid(data.poll_id) || !mongoose.Types.ObjectId.isValid(data.chat_room_id) || !mongoose.Types.ObjectId.isValid(data.poll_option_id)) {
                throw new Error("Invalid ObjectId format for poll_id, chat_room_id, or poll_option_id");
            }

            if (_.has(data, "existing_poll_option_id") && data.existing_poll_option_id !== "" && data.existing_poll_option_id !== null) {
                let fetchPoll = await chatRepo.getByField({ "_id": mongoose.Types.ObjectId(data.poll_id), "chat_room_id": mongoose.Types.ObjectId(data.chat_room_id), "type": "poll", "isDeleted": false });
                if (!fetchPoll) {
                    throw new Error("Poll not found or invalid chat room ID");
                }

                let existingPollOptionId = mongoose.Types.ObjectId(data.existing_poll_option_id);

                let pollOption = fetchPoll.poll_options.find(option => option._id.toString() === existingPollOptionId.toString());
                if (!pollOption) {
                    throw new Error("Poll option not found");
                }

                let user_id = mongoose.Types.ObjectId(userId);

                await chatRepo.removePollResponse(mongoose.Types.ObjectId(data.chat_room_id), existingPollOptionId, user_id);


                let pollOptionId = mongoose.Types.ObjectId(data.poll_option_id);

                let updatedChat = await chatRepo.updatePollResponse(mongoose.Types.ObjectId(data.chat_room_id), pollOptionId, user_id);
                if (updatedChat) {
                    io.emit(data.chat_room_id + "poll", updatedChat);
                }

            } else {
                let fetchPoll = await chatRepo.getByField({ "_id": mongoose.Types.ObjectId(data.poll_id), "chat_room_id": mongoose.Types.ObjectId(data.chat_room_id), "type": "poll", "isDeleted": false });
                if (!fetchPoll) {
                    throw new Error("Poll not found or invalid chat room ID");
                }

                let pollOptionId = mongoose.Types.ObjectId(data.poll_option_id);

                let pollOption = fetchPoll.poll_options.find(option => option._id.toString() === pollOptionId.toString());
                if (!pollOption) {
                    throw new Error("Poll option not found");
                }

                let user_id = mongoose.Types.ObjectId(userId);

                let updatedChat = await chatRepo.updatePollResponse(mongoose.Types.ObjectId(data.chat_room_id), pollOptionId, user_id);
                if (updatedChat) {
                    io.emit(data.chat_room_id + "poll", updatedChat);
                }
            }
        } catch (error) {
            console.error("Error in send_poll_response socket event:", error);
        }
    });




    socket.on("disconnect", () => {
        console.log('A user disconnected');
    });

});