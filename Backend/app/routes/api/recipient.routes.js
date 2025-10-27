const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const recipientController = require("webservices/recipient.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();



namedRouter.all('/recipient*', auth.authenticateAPI);



/**
 * @swagger
 * /recipient/add:
 *   post:
 *     summary: Add/Insert Recipients
 *     tags:
 *       - Recipient
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     consumes:
 *       - multipart/form-data
 *     parameters:
 *         schema:
 *           type: object
 *           properties:
 *             title:
 *               type: string
 *             monthly_price:
 *               type: number
 *             features:
 *               type: array
 *               items:
 *                 type: string
 *     responses:
 *       200:
 *         description: Recipients added successfully.
 *       400:
 *         description: Failed to add recipients at this moment.
 *       500:
 *         description: Server Error
 */
namedRouter.post('api.recipient.add', '/recipient/add', request_param.any(), recipientController.addRecipient);





/**
 * @swagger
 * /recipient/list:
 *   get:
 *     summary: List of Recipients
 *     tags:
 *       - Recipient
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     responses:
 *       200:
 *         description: Recipients list fetched successfully.
 *       400:
 *         description: Failed to fetch recipients list at this moment.
 *       500:
 *         description: Server Error
 */
namedRouter.get('api.recipient.list', '/recipient/list', request_param.any(), recipientController.listOfRecipients);






/**
 * @swagger
 * /recipient/update-message:
 *   post:
 *     summary: Update Recipients Message
 *     tags:
 *       - Recipient
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     consumes:
 *       - multipart/form-data
 *     parameters:
 *         schema:
 *           type: object
 *           properties:
 *             title:
 *               type: string
 *             monthly_price:
 *               type: number
 *             features:
 *               type: array
 *               items:
 *                 type: string
 *     responses:
 *       200:
 *         description: Recipient messages updated successfully.
 *       400:
 *         description: Failed to add recipient messages at this moment.
 *       500:
 *         description: Server Error
 */
namedRouter.post('api.recipient.update.message', '/recipient/update-message', request_param.any(), recipientController.updateRecipientMessage);






/**
 * @swagger
 * /recipient/delete:
 *   delete:
 *     summary: Delete Recipient
 *     tags:
 *       - Recipient
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     responses:
 *       200:
 *         description: Recipient deleted successfully.
 *       400:
 *         description: Failed to delete recipient at this moment.
 *       500:
 *         description: Server Error
 */
namedRouter.delete('api.recipient.delete', '/recipient/delete', request_param.any(), recipientController.deleteRecipient);





/**
 * @swagger
 * /recipient/edit:
 *   post:
 *     summary: Update Recipient
 *     tags:
 *       - Recipient
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     consumes:
 *       - multipart/form-data
 *     parameters:
 *         schema:
 *           type: object
 *           properties:
 *             title:
 *               type: string
 *             monthly_price:
 *               type: number
 *             features:
 *               type: array
 *               items:
 *                 type: string
 *     responses:
 *       200:
 *         description: Recipient updated successfully.
 *       400:
 *         description: Failed to update recipient at this moment.
 *       500:
 *         description: Server Error
 */
namedRouter.post('api.recipient.edit', '/recipient/edit', request_param.any(), recipientController.editRecipient);





/**
 * @swagger
 * /recipient/add/later:
 *   post:
 *     summary: Add/Insert Recipients
 *     tags:
 *       - Recipient
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     consumes:
 *       - multipart/form-data
 *     parameters:
 *         schema:
 *           type: object
 *           properties:
 *             title:
 *               type: string
 *             monthly_price:
 *               type: number
 *             features:
 *               type: array
 *               items:
 *                 type: string
 *     responses:
 *       200:
 *         description: Recipients added successfully.
 *       400:
 *         description: Failed to add recipients at this moment.
 *       500:
 *         description: Server Error
 */
namedRouter.post('api.recipient.add.later', '/recipient/add/later', request_param.any(), recipientController.addRecipientLater);





/**
 * @swagger
 * /recipient/co-host/add/later:
 *   post:
 *     summary: Add/Insert CoHosts Later
 *     tags:
 *       - Recipient
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     consumes:
 *       - multipart/form-data
 *     parameters:
 *         schema:
 *           type: object
 *           properties:
 *             title:
 *               type: string
 *             monthly_price:
 *               type: number
 *             features:
 *               type: array
 *               items:
 *                 type: string
 *     responses:
 *       200:
 *         description: Co hosts added successfully.
 *       400:
 *         description: Failed to add co hosts at this moment.
 *       500:
 *         description: Server Error
 */
namedRouter.post('api.recipient.co.host.add.later', '/recipient/co-host/add/later', request_param.any(), recipientController.addCoHostLater);





/**
 * @swagger
 * /recipient/delete/later:
 *   post:
 *     summary: Delete Recipient Later (Aftr booking is sent)
 *     tags:
 *       - Recipient
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     parameters:
 *         schema:
 *           type: object
 *           properties:
 *             email:
 *               type: string
 *             card_envelope_id:
 *               type: string
 *             card_envelope_event_id:
 *               type: string
 *     responses:
 *       200:
 *         description: Recipient has been deleted from this event successfully.
 *       400:
 *         description: Failed to delete recipient from this event at this moment.
 *       500:
 *         description: Server Error
 */
namedRouter.post('api.recipient.delete.later', '/recipient/delete/later', request_param.any(), recipientController.deleteRecipientLater);





/**
 * @swagger
 * /recipient/details:
 *   get:
 *     summary: Details of Recipients
 *     tags:
 *       - Recipient
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     parameters:
 *       - in: query
 *         name: card_envelope_id
 *         description: The _id of the Card Envelope
 *         schema:
 *           type: string
 *           example: "23535635646"
 *     responses:
 *       200:
 *         description: Recipient details fetched successfully.
 *       400:
 *         description: Failed to fetch recipient details at this moment.
 *       500:
 *         description: Server Error
 */
namedRouter.get('api.recipient.details', '/recipient/details', request_param.any(), recipientController.detailsOfRecipient);


module.exports = router;




