const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const giftCardController = require("../../modules/webservices/gift_card.controller");
const multer = require('multer');
const fs = require('fs');

const request_param = multer();


namedRouter.all('/gift-card*', auth.authenticateAPI)

/**
  * @swagger
  * /about-us:
  *   get:
  *     summary: Get list of Gift Cards
  *     tags:
  *       - Gift Card
  *     security:
  *       - Token: []
  *     produces:
  *       - application/json
  *     responses:
  *       200:
  *         description: Gift card list fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/
namedRouter.get('api.gift-card.list', '/gift-card/list', request_param.any(), giftCardController.list);



module.exports = router;