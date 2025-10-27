
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const colorRepo = require("../color/repositories/color.repository");
const e = require('connect-flash');
const utils = require("../../helper/utils");



class ColorController {
    constructor() { }

    /* @Method: Color
    // @Description: color list
    */
    async list(req, res) {
        try {
            let getcolorList = await colorRepo.getAllColor(req);
            if (!_.isEmpty(getcolorList)) {
                return requestHandler.sendSuccess(res, "Color list fetched successfully")(getcolorList);
            } else {
                return requestHandler.throwError(400, 'Bad Request', 'Oops!No data fiund')();
            }
        } catch (error) {
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    }

};

module.exports = new ColorController();
