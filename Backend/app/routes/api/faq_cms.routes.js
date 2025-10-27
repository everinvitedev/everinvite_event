const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const aboutUsController = require("../../modules/webservices/about-us.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();

namedRouter.all('/about-us*', auth.authenticateAPI);


/**
  * @swagger
  * /about-us:
  *   get:
  *     summary: Get about us details
  *     tags:
  *       - AboutUs
  *     security:
  *       - Token: []
  *     produces:
  *       - application/json
  *     responses:
  *       200:
  *         description: About Us  Details fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/
namedRouter.get('api.about-us', '/about-us', request_param.any(), aboutUsController.details);



module.exports = router;