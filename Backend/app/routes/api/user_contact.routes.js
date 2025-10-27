const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const userContactController = require("../../modules/webservices/user_contact.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();
namedRouter.all('/user-contact*', auth.authenticateAPI);
/**
  * @swagger
  * /user-contact/create:
  *   post:  
  *     summary: Add user contact 
  *     tags:
  *       - User Contact
  *     security:
  *       - Token: []
  *     produces:
  *       - application/json
  *     parameters:
  *       - in: body
  *         name: body
  *         description: User contact information
  *         required: true
  *         schema:
  *           type: object
  *           properties:
  *             fullName:
  *               type: string
  *               example: "John Doe"
  *               description: Full name of the user
  *             email:
  *               type: string
  *               example: "john.doe@example.com"
  *               description: Email address of the user
  *             phone:
  *               type: string
  *               example: "+1234567890"
  *               description: Phone number of the user
  *     responses:
  *       200:
  *         description: User Contact added successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/



namedRouter.post('api.user-contact.create', '/user-contact/create', request_param.any(), userContactController.create);

/**
  * @swagger
  * /user-contact/group/create:
  *   post:  
  *     summary: Add user contact 
  *     tags:
  *       - User Contact
  *     security:
  *       - Token: []
  *     produces:
  *       - application/json
  *     parameters:
  *       - in: body
  *         name: body
  *         description: Group contact information
  *         required: true
  *         schema:
  *           type: object
  *           properties:
  *             name:
  *               type: string
  *               example: "Second Group"
  *               description: Name of the contact group
  *             contact:
  *               type: array
  *               items:
  *                 type: string
  *               example: ["6719d3eb2cc2f5c28832ea40"]
  *               description: List of user contact IDs
  *     responses:
  *       200:
  *         description: User Contact added successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/

namedRouter.post('api.user-contact.group.create', '/user-contact/group/create', request_param.any(), userContactController.creategroupContact);
/**
  * @swagger
  * /user-contact/list:
  *   get:
  *     summary: Get user contact list
  *     tags:
  *       - User Contact
  *     security:
  *       - Token: []
  *     produces:
  *       - application/json
  *     parameters:
  *       - in: query
  *         name: search
  *         description: Search with fullname,phone and email
  *         schema:
  *           type: string
  *           example: "John Down"
  *       - in: query
  *         name: group_id
  *         description: Group Id 
  *         schema:
  *           type: string
  *           example: "6719e8c0a7622c5099582c9c"
  *       - in: query
  *         name: page
  *         description: Page number
  *         schema:
  *           type: integer
  *           example: 1
  *       - in: query
  *         name: perpage
  *         description: Number of categories to retrieve per page
  *         schema:
  *           type: integer
  *           example: 10
  *     responses:
  *       200:
  *         description: Added Contact list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/
namedRouter.get('api.user-contact.list', '/user-contact/list', request_param.any(), userContactController.list);

/**
  * @swagger
  * /user-contact/group/list:
  *   get:
  *     summary: Get user group list
  *     tags:
  *       - User Contact
  *     security:
  *       - Token: []
  *     produces:
  *       - application/json
  *     parameters:
  *       - in: query
  *         name: page
  *         description: Page number
  *         schema:
  *           type: integer
  *           example: 1
  *       - in: query
  *         name: perpage
  *         description: Number of data to retrieve per page
  *         schema:
  *           type: integer
  *           example: 10
  *     responses:
  *       200:
  *         description: Group list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/
namedRouter.get('api.user-contact.group.list', '/user-contact/group/list', request_param.any(), userContactController.grouplist);




/**
* @swagger
* /user-contact/delete:
*   delete:
*     summary: Delete user contact details
*     tags:
*       - User Contact
*     security:
*       - Token: []
*     consumes:
*       - application/json
*     produces:
*       - application/json
*     parameters:
*       - name: ids
*         in: formData
*         required: true
*         type: array
*         items:
*           type: string
*         description: Array of contact IDs to delete
*     responses:
*       200:
*         description: Contact(s) removed successfully.
*       400:
*         description: Bad Request
*       403:
*         description: Forbidden
*       500:
*         description: Server Error
*/

namedRouter.delete('api.user-contact.delete', '/user-contact/delete', request_param.any(), userContactController.delete);

module.exports = router;