const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const licenseController = require("../../modules/webservices/license.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();

/**
  * @swagger
  * /license/list:
  *   get:
  *     summary: Get license list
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
  *         description: Number of license to retrieve per page
  *         schema:
  *           type: integer
  *           example: 10
  *     responses:
  *       200:
  *         description:License list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/


namedRouter.get('api.license.list', '/license/list', request_param.any(), licenseController.list);


module.exports = router;