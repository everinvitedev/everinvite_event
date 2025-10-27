const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const subcategoryController = require("../../modules/webservices/sub-category.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();

/**
  * @swagger
  * /sub-category/list:
  *   get:
  *     summary: Get sub-category list
  *     tags:
  *       - Sub Category
  *     security:
  *       - Token: []
  *     produces:
  *       - application/json
  *     parameters:
  *       - in: query
  *         name: page
  *         description: Page number
  *         required: true
  *         schema:
  *           type: integer
  *           example: 1
  *       - in: query
  *         name: perpage
  *         description: Number of sub categories to retrieve per page
  *         required: true
  *         schema:
  *           type: integer
  *           example: 10
  *     responses:
  *       200:
  *         description: Sub category list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/


namedRouter.get('api.sub-category.list', '/sub-category/list', request_param.any(), subcategoryController.list);


module.exports = router;