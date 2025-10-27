const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const sealController = require("webservices/seal.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();



// namedRouter.all('/seal*', auth.authenticateAPI)


/**
  * @swagger
  * /seal/list:
  *   get:
  *     summary: Get seal list
  *     tags:
  *       - Seal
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
  *         description: Envelope list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/


namedRouter.get('api.seal.list', '/seal/list', request_param.any(), sealController.list);


module.exports = router;