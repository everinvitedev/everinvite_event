
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const licenseRepo = require("../license/repositories/license.repository");
const e = require('connect-flash');
const utils = require("../../helper/utils");



class LicenseController {
    constructor() { }

    /* @Method: License
    // @Description: license list
    */
    async list(req, res) {
        try {
            let getList = await licenseRepo.getAllLicense(req);
            if (!_.isEmpty(getList)) {
                return requestHandler.sendSuccess(res, "License list fetched successfully")(getList);
            } else {
                return requestHandler.throwError(400, 'Bad Request', 'Oops!No data fiund')();
            }
        } catch (error) {
            console.log("error------>", error);
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    }

};

module.exports = new LicenseController();
