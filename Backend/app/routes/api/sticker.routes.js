const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const stickerController = require("webservices/sticker.controller");
const multer = require('multer');
const fs = require('fs');

const Storage = multer.diskStorage({
  destination: (req, file, callback) => {
    if (!fs.existsSync("./public/uploads/sticker")) {
      fs.mkdirSync("./public/uploads/sticker");
    }
    if (!fs.existsSync("./public/uploads/sticker")) {
      fs.mkdirSync("./public/uploads/sticker");
    }
    callback(null, "./public/uploads/sticker");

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
  * /sticker/list/by-admin:
  *   get:
  *     summary: Get sticker list (added by Admin)
  *     tags:
  *       - Sticker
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
  *         description: Sticker list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/
namedRouter.get('api.sticker.list', '/sticker/list', request_param.any(), stickerController.list);



namedRouter.all('/sticker*', auth.authenticateAPI);



/**
 * @swagger
 * /sticker/add:
 *   post:
 *     summary: Add/Insert Sticker Image
 *     tags:
 *       - Sticker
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
 *         description: Sticker added successfully.
 *       400:
 *         description: Failed to add sticker at this moment.
 *       500:
 *         description: Server Error
 */
namedRouter.post('api.sticker.add', '/sticker/add', uploadFile.any(), stickerController.addSticker);


module.exports = router;