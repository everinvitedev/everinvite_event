const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const cmsController = require("../../modules/webservices/cms-management.controller");
const multer = require('multer');
const request_param = multer();


/**
  * @swagger
  * /cms/:{slug}:
  *   get:
  *     summary: Get CMS details by slug
  *     tags:
  *       - CMS
  *     security:
  *       - Token: []
  *     parameters:
  *       - in: path
  *         name: slug
  *         required: true
  *         description: The slug of the CMS page (e.g., 'terms-conditions', 'privacy-policy')
  *         schema:
  *           type: string
  *           enum: [ "terms-conditions", "privacy-policy" ]
  *     produces:
  *       - application/json
  *     responses:
  *       200:
  *         description: CMS details fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/

namedRouter.get('api.cms.slug', '/cms/:slug', request_param.any(), cmsController.details);



module.exports = router;