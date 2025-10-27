
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const faqRepo = require("../faq/repositories/faq.repository");
const faqCmsRepo = require("../faq_cms/repositories/faq_cms.repository");
const e = require('connect-flash');
const utils = require("../../helper/utils");



class FAQController {
    constructor() { }

    /* @Method: FAQ
       // @Description: FAQ list
       */
    async list(req, res) {
        try {
            let faqDetails = await faqRepo.getByField({ isDeleted: false, status: "Active" });
            let getFaqList = await faqCmsRepo.getAllFaqList(req);
            if (!_.isEmpty(faqDetails) || !_.isEmpty(getFaqList)) {
                let responseData = {
                    faqDetails: faqDetails || [],
                    faqList: getFaqList || []
                };
                return requestHandler.sendSuccess(res, "FAQ list fetched successfully")(responseData);
            } else {
                return  requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')();
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    }


};

module.exports = new FAQController();
