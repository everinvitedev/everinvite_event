const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const faqController = require("../../modules/webservices/faq.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();



/**
  * @swagger
  * /faq/list:
  *   get:
  *     summary: Get  list of FAQs
  *     tags:
  *       - FAQ
  *     security:
  *       - Token: []
  *     produces:
  *       - application/json
  *     parameters:
  *       - in: query
  *         name: page
  *         schema:
  *           type: integer
  *         description: The page number to retrieve
  *       - in: query
  *         name: perpage
  *         schema:
  *           type: integer
  *           default: 10
  *         description: Number of FAQs per page
  *     responses:
  *       200:
  *         description: FAQ list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/

namedRouter.get('api.faq.list', '/faq/list', request_param.any(), faqController.list);

module.exports = router;