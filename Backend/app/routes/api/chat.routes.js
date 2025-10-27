const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const fs = require('fs');
const chatController = require('webservices/chat.controller');
const multer = require("multer");

const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/chat")) {
            fs.mkdirSync("./public/uploads/chat");
        }
        callback(null, "./public/uploads/chat");

    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "@" + file.originalname);
    }
});

const uploadFile = multer({
    storage: Storage
});


namedRouter.all('/chat*', auth.authenticateAPI);


/**
 * @swagger
 * /chat-room/create:
 *   post:
 *     summary: Create or Get Chat Room
 *     tags:
 *       - Chat
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     responses:
 *        200:
 *          description: Chat room created successfully!
 *        400:
 *          description: Bad Request
 *        500:
 *          description: Server Error
 */
namedRouter.post('api.chat.room.create', '/chat-room/create', request_param.any(), chatController.createChatRoom);





/**
 * @swagger
 * /chat/list:
 *   post:
 *     summary: Get Chats
 *     tags:
 *       - Chat
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     parameters:
 *       - name: body
 *         in: body
 *         description: List of chats
 *         required: true
 *         schema:
 *             type: object
 *             required:
 *                 - chat_room_id
 *             properties:
 *                 chat_room_id:
 *                     type: string
 *     responses:
 *        200:
 *          description: Chat list has been fetched successfully
 *        400:
 *          description: Bad Request
 *        500:
 *          description: Server Error
 */
namedRouter.post('api.chat.list', '/chat/list', chatController.listOfChats);





/**
 * @swagger
 * /chat/save-attachments:
 *   post:
 *     summary: Save Attachments
 *     tags:
 *       - Chat
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     parameters:
 *       - name: body
 *         in: body
 *         description: Save attachments of a chat
 *         required: true
 *         schema:
 *             type: object
 *             required:
 *                 - user_id
 *             properties:
 *                 user_id:
 *                     type: string
 *     responses:
 *        200:
 *          description: Chat attchments have been saved successfully!
 *        400:
 *          description: Bad Request
 *        500:
 *          description: Server Error
 */
namedRouter.post('api.chat.save.attachments', '/chat/save-attachments', uploadFile.any(), chatController.saveChatAttachments);





/**
 * @swagger
 * /chat-poll/create:
 *   post:
 *     summary: Create a Chat Poll
 *     tags:
 *       - Chat
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     responses:
 *        200:
 *          description: Poll created successfully!
 *        400:
 *          description: Bad Request
 *        500:
 *          description: Server Error
 */
namedRouter.post('api.chat.poll.create', '/chat-poll/create', request_param.any(), chatController.createPoll);



module.exports = router;