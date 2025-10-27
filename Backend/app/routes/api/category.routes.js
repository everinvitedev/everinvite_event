const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const categoryController = require("../../modules/webservices/category.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();

/**
  * @swagger
  * /category/list:
  *   get:
  *     summary: Get category list
  *     tags:
  *       - Category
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
  *         description: Number of categories to retrieve per page
  *         required: true
  *         schema:
  *           type: integer
  *           example: 10
  *     responses:
  *       200:
  *         description: Category list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/


namedRouter.get('api.category.list', '/category/list', request_param.any(), categoryController.list);


module.exports = router;