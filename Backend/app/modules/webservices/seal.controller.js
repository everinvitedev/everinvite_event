
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const fs = require('fs');
const jwt = require('jsonwebtoken');
const sealRepo = require("seal/repositories/seal.repository");



class SealController {
    constructor() { }


    /* @Method: list
    // @Description: Seal list
    */
    async list(req, res) {
        try {
            let getList = await sealRepo.getAllByField({ "status": "Active", "isDeleted": false });

            if (!_.isEmpty(getList)) {
                return requestHandler.sendSuccess(res, "Seal list fetched successfully")(getList);
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "No seals available right now!" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    }

};

module.exports = new SealController();
