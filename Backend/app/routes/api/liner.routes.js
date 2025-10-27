const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const linerController = require("webservices/liner.controller");
const multer = require('multer');
const fs = require('fs');

const Storage = multer.diskStorage({
  destination: (req, file, callback) => {
    if (!fs.existsSync("./public/uploads/liner")) {
      fs.mkdirSync("./public/uploads/liner");
    }
    if (!fs.existsSync("./public/uploads/liner")) {
      fs.mkdirSync("./public/uploads/liner");
    }
    callback(null, "./public/uploads/liner");

  },
  filename: (req, file, callback) => {
    callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
  }
});

const uploadFile = multer({
  storage: Storage
});

const request_param = multer();


/**
  * @swagger
  * /liner/list:
  *   get:
  *     summary: Get liner list
  *     tags:
  *       - Liner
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
  *         description: Number of categories to retrieve per page
  *         schema:
  *           type: integer
  *           example: 10
  *     responses:
  *       200:
  *         description: Envelope Liner list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/
namedRouter.get('api.liner.list', '/liner/list', request_param.any(), linerController.list);



namedRouter.all('/liner*', auth.authenticateAPI)




/**
 * @swagger
 * /liner/add:
 *   post:
 *     summary: Add/Insert Liner Image
 *     tags:
 *       - Liner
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
 *         description: Liner added successfully.
 *       400:
 *         description: Failed to add liner at this moment.
 *       500:
 *         description: Server Error
 */
namedRouter.post('api.liner.add', '/liner/add', uploadFile.any(), linerController.addLiner);


module.exports = router;