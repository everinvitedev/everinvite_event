const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const stampController = require("webservices/stamp.controller");
const multer = require('multer');
const fs = require('fs');

const Storage = multer.diskStorage({
  destination: (req, file, callback) => {
    if (!fs.existsSync("./public/uploads/stamp")) {
      fs.mkdirSync("./public/uploads/stamp");
    }
    if (!fs.existsSync("./public/uploads/stamp")) {
      fs.mkdirSync("./public/uploads/stamp");
    }
    callback(null, "./public/uploads/stamp");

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
  * /stamp/list:
  *   get:
  *     summary: Get Stamp list
  *     tags:
  *       - Stamp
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
  *         description: Stamp list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/
namedRouter.get('api.stamp.list', '/stamp/list', request_param.any(), stampController.list);


namedRouter.all('/stamp*', auth.authenticateAPI)




/**
 * @swagger
 * /stamp/add:
 *   post:
 *     summary: Add/Insert Stamp Image
 *     tags:
 *       - Stamp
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
 *         description: Stamp added successfully.
 *       400:
 *         description: Failed to add stamp at this moment.
 *       500:
 *         description: Server Error
 */
namedRouter.post('api.stamp.add', '/stamp/add', uploadFile.any(), stampController.addStamp);


module.exports = router;