const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const giftCardRepo = require("../gift_card/repositories/gift_card.repository");



class GiftCardController {
    constructor() { }


    /* @Method: list
    // @Description: List of Gift Cards
    */
    async list(req, res) {
        try {
            let giftCardList = await giftCardRepo.getAllByField({ isDeleted: false, status: "Active" });

            if (!_.isEmpty(giftCardList)) {
                return requestHandler.sendSuccess(res, "Gift card list fetched successfully.")(giftCardList);
            } else {
                return requestHandler.throwError(400, 'Bad Request', 'Oops! No gift cards found')();
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };

};


module.exports = new GiftCardController();

