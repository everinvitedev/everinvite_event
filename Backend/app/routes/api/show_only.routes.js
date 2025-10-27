const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const showonlyController = require("../../modules/webservices/show_only.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();

/**
  * @swagger
  * /show-only/list:
  *   get:
  *     summary: Get show only list
  *     tags:
  *       - Show Only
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
  *         description: Number of show only to retrieve per page
  *         schema:
  *           type: integer
  *           example: 10
  *     responses:
  *       200:
  *         description: Show Only list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/


namedRouter.get('api.show-only.list', '/show-only/list', request_param.any(), showonlyController.list);


module.exports = router;