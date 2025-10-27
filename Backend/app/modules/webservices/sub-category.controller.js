
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const subcategoryRepo = require("../sub_category/repositories/sub_category.repository");
const e = require('connect-flash');
const utils = require("../../helper/utils");



class SubCategoryController {
    constructor() { }

    /* @Method: Category
    // @Description: category list
    */
    async list(req, res) {
        try {
            if (req.query.type === "per_category") {
                let getsubcategoryList = await subcategoryRepo.getAllSubCategory(req);
                if (!_.isEmpty(getsubcategoryList)) {
                    requestHandler.sendSuccess(res, "Sub Categories fetched successfully")(getsubcategoryList);
                } else {
                    requestHandler.throwError(400, 'Bad Request', 'Oops!No data fiund')();
                }
            } else if (req.query.type === "all") {
                let subcategoryList = await subcategoryRepo.getAllWithPagination(req);
                if (!_.isEmpty(subcategoryList)) {
                    requestHandler.sendSuccess(res, "All Sub Categories fetched successfully")(subcategoryList);
                } else {
                    requestHandler.throwError(400, 'Bad Request', 'Oops!No data fiund')();
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Please enter proper type!" });
            }
        } catch (error) {
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    }

};

module.exports = new SubCategoryController();
