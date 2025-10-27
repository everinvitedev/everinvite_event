
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const categoryRepo = require("../category/repositories/category.repository");
const e = require('connect-flash');
const utils = require("../../helper/utils");



class CategoryController {
    constructor() { }

    /* @Method: Category
    // @Description: category list
    */
    async list(req, res) {
        try {
            let getcategoryList = await categoryRepo.getAllCategory(req);
            if (!_.isEmpty(getcategoryList)) {
                return  requestHandler.sendSuccess(res, "Category list fetched successfully")(getcategoryList);
            } else {
                return  requestHandler.throwError(400, 'Bad Request', 'Oops!No data fiund')();
            }
        } catch (error) {
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    }

};

module.exports = new CategoryController();
