const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const settingController = require('webservices/settings.controller');
const multer = require('multer');
const fs = require('fs');
const request_param = multer();


// namedRouter.all('/setting*', auth.authenticateAPI);


/**
 * @swagger
 * /setting/details:
 *   get:
 *     summary: Setting Details
 *     tags:
 *       - Settings
 *     produces:
 *       - application/json
 *     responses:
 *        200:
 *          description: Setting details fetched Successfully
 *        400:
 *          description: Bad Request
 *        500:
 *          description: Server Error
 */
namedRouter.get('api.setting.details', '/setting/details', settingController.details);


module.exports = router;