const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const businessController = require("../../modules/webservices/b2b_partner.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();

/**
 * @swagger
 * /business-collaboration/create:
 *   post:
 *     summary: B2B Collaboration Create
 *     tags:
 *       - B2B
 *     produces:
 *       - application/json
 *     parameters:
 *       - name: body
 *         in: body
 *         description: B2B Collaboration Create
 *         required: true
 *         schema:
 *           type: object
 *           required:
 *             - name
 *             - email
 *             - phone
 *             - address
 *           properties:
 *             name:
 *               type: string
 *             email:
 *               type: string
 *             phone:
 *               type: string
 *             address:
 *               type: string
 *           example:
 *             name: john
 *             email: example@example.com
 *             phone: 1414787485
 *             address: kolkata
 *             
 *     responses:
 *       200:
 *         description: B2B customer created successfully!
 *       403:
 *         description: No account found!
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Server Error
 */
namedRouter.post('api.business-collaboration.create', '/business-collaboration/create', request_param.any(), businessController.insert);



namedRouter.all('/business*', auth.authenticateAPI);



/**
 * @swagger
 * /business/redeem-promo-code:
 *   post:
 *     summary: Redeem B2B Promo Code 
 *     tags:
 *       - B2B
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     parameters:
 *       - name: body
 *         in: body
 *         description: B2B Promo code redeem by User
 *         required: true
 *         schema:
 *           type: object
 *           required:
 *             - promo_code
 *           properties:
 *             promo_code:
 *               type: string
 *     responses:
 *       200:
 *         description: Promo code redeemed successfully!
 *       403:
 *         description: No account found!
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Server Error
 */
namedRouter.post('api.business.redeem.promo.code', '/business/redeem-promo-code', request_param.any(), businessController.redeemPromoCode);


module.exports = router;