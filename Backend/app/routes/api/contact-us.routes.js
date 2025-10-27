const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const contactUsController = require("../../modules/webservices/contact-us.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();


/**
 * @swagger
 * /contact-us/submit:
 *   post:
 *     summary: Submit a contact us form
 *     tags:
 *       - ContactUs
 *     produces:
 *       - application/json
 *     parameters:
 *         - name: body
 *           in: body
 *           description:
 *           schema:
 *             type: object
 *             required:
 *                 - fullName
 *                 - email
 *                 - subject
 *                 - message
 *             properties:
 *                 fullName:
 *                     type: string
 *                 email:
 *                     type: string
 *                 subject:
 *                     type: string
 *                 message:
 *                     type: string
 * 
 *     responses:
 *        200:
 *          description: Contact Us created successfully!
 *        403:
 *          description: Contact Us already exists
 *        400:
 *          description: Bad Request
 *        500:
 *          description: Server Error
 */

namedRouter.post('api.contact-us.submit', '/contact-us/submit', request_param.any(), contactUsController.submit);



/**
  * @swagger
  * /contact-us/cms/details:
  *   get:
  *     summary: Get contact us  details
  *     tags:
  *       - ContactUs
  *     security:
  *       - Token: []
  *     produces:
  *       - application/json
  *     responses:
  *       200:
  *         description: Contact details fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/

namedRouter.get('api.contact-us.cms.details', '/contact-us/cms/details', request_param.any(), contactUsController.details);





module.exports = router;