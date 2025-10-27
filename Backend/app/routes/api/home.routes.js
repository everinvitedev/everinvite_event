const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const homecontentController = require("../../modules/webservices/home.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();

/**
  * @swagger
  * /home-content/list:
  *   get:
  *     summary: Get home content list
  *     tags:
  *       - Home Content
  *     security:
  *       - Token: []
  *     produces:
  *       - application/json
  *     responses:
  *       200:
  *         description: Home list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/


namedRouter.get('api.home-content.list', '/home-content/list', request_param.any(), homecontentController.list);





/**
  * @swagger
  * /home-content/seo/details:
  *   get:
  *     summary: Get home content SEO details
  *     tags:
  *       - Home Content
  *     security:
  *       - Token: []
  *     produces:
  *       - application/json
  *     responses:
  *       200:
  *         description: Home content SEO fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/
namedRouter.get('api.home-content.seo.details', '/home-content/seo/details', request_param.any(), homecontentController.seoDetails);


module.exports = router;