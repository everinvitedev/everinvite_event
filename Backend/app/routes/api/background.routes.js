const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const backgroundController = require("webservices/background.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();


/**
  * @swagger
  * /background/list:
  *   get:
  *     summary: Get Background list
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
  *         description: Background list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/
namedRouter.get('api.background.list', '/background/list', request_param.any(), backgroundController.list);


module.exports = router;