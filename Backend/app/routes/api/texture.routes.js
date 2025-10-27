const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const textureController = require("webservices/texture.controller");
const multer = require('multer');
const fs = require('fs');

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/texture")) {
            fs.mkdirSync("./public/uploads/texture");
        }
        if (!fs.existsSync("./public/uploads/texture")) {
            fs.mkdirSync("./public/uploads/texture");
        }
        callback(null, "./public/uploads/texture");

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
  * /texture/list:
  *   get:
  *     summary: Get Texture list
  *     tags:
  *       - Texture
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
namedRouter.get('api.texture.list', '/texture/list', request_param.any(), textureController.list);


namedRouter.all('/texture*', auth.authenticateAPI);





/**
 * @swagger
 * /texture/add:
 *   post:
 *     summary: Add/Insert Texture Image
 *     tags:
 *       - Texture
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
 *         description: Texture added successfully.
 *       400:
 *         description: Failed to add texture at this moment.
 *       500:
 *         description: Server Error
 */
namedRouter.post('api.texture.add', '/texture/add', uploadFile.any(), textureController.addTexture);


module.exports = router;