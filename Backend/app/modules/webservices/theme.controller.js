
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const themeRepo = require("../theme/repositories/theme.repository");
const e = require('connect-flash');
const utils = require("../../helper/utils");



class ThemeController {
    constructor() { }

    /* @Method: Theme
    // @Description: color list
    */
    async list(req, res) {
        try {
            let getcolorList = await themeRepo.getAllTheme(req);
            if (!_.isEmpty(getcolorList)) {
                requestHandler.sendSuccess(res, "Theme list fetched successfully")(getcolorList);
            } else {
                requestHandler.throwError(400, 'Bad Request', 'Oops!No data fiund')();
            }
        } catch (error) {
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    }

};

module.exports = new ThemeController();
