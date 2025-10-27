
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const homeRepo = require("../home/repositories/home.repository");
const e = require('connect-flash');
const utils = require("../../helper/utils");



class HomeController {
    constructor() { }

    /* @Method: Home
    // @Description: home list
    */
    async list(req, res) {
        try {
            let getList = await homeRepo.getAllByField({ "status": "Active", "isDeleted": false });
            if (!_.isEmpty(getList)) {
                requestHandler.sendSuccess(res, "Home list fetched successfully")(getList);
            } else {
                requestHandler.throwError(400, 'Bad Request', 'Oops!No data fiund')();
            }
        } catch (error) {
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    }



    /* @Method: Home
    // @Description: home content SE0 details
    */
    async seoDetails(req, res) {
        try {
            let homeSeoDetails = await homeRepo.getByFieldSEO({ "isDeleted": false });

            if (!_.isEmpty(homeSeoDetails)) {
                requestHandler.sendSuccess(res, "Home seo details fetched successfully")(homeSeoDetails);
            } else {
                requestHandler.throwError(400, 'Bad Request', 'Oops!! No SEO data fiund')();
            }
        } catch (error) {
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    }

};

module.exports = new HomeController();
