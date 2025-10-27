
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const brandRepo = require("../brand/repositories/brand.repository");
const e = require('connect-flash');
const utils = require("../../helper/utils");



class BrandController {
    constructor() { }

    /* @Method: Brand
    // @Description: brand list
    */
    async list(req, res) {
        try {
            let getList = await brandRepo.getAllBrandList(req);
            if (!_.isEmpty(getList)) {
                return requestHandler.sendSuccess(res, "Brand list fetched successfully")(getList);
            } else {
                return requestHandler.throwError(400, 'Bad Request', 'Oops!No data fiund')();
            }
        } catch (error) {
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    }

};

module.exports = new BrandController();
