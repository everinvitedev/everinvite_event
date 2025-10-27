const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const colorController = require("../../modules/webservices/color.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();

/**
  * @swagger
  * /color/list:
  *   get:
  *     summary: Get color list
  *     tags:
  *       - Color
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
  *         description: Color list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/


namedRouter.get('api.color.list', '/color/list', request_param.any(), colorController.list);


module.exports = router;