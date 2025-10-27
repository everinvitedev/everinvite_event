
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const showonlyRepo = require("../show_only/repositories/show_only.repository");
const e = require('connect-flash');
const utils = require("../../helper/utils");



class ShowOnlyController {
    constructor() { }

    /* @Method: Show Only
    // @Description: brand list
    */
    async list(req, res) {
        try {
            let getList = await showonlyRepo.getAllShowOnly(req);
            if (!_.isEmpty(getList)) {
                return requestHandler.sendSuccess(res, "Show Only list fetched successfully")(getList);
            } else {
                return requestHandler.throwError(400, 'Bad Request', 'Oops!No data fiund')();
            }
        } catch (error) {
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    }

};

module.exports = new ShowOnlyController();
