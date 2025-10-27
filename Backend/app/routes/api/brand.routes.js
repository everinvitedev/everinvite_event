const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const brandController = require("../../modules/webservices/brand.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();

/**
  * @swagger
  * /brand/list:
  *   get:
  *     summary: Get brand list
  *     tags:
  *       - Brand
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
  *         description: Brand list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/


namedRouter.get('api.brand.list', '/brand/list', request_param.any(), brandController.list);


module.exports = router;