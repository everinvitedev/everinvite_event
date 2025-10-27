
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const fs = require('fs');
const jwt = require('jsonwebtoken');
const envelopeRepo = require("envelope/repositories/envelope.repository");



class EnvelopeController {
    constructor() { }


    /* @Method: list
    // @Description: Envelope list
    */
    async list(req, res) {
        try {
            let getList = await envelopeRepo.getAllByField({ "status": "Active", "isDeleted": false });

            if (!_.isEmpty(getList)) {
                return requestHandler.sendSuccess(res, "Envelope list fetched successfully")(getList);
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Unable to fetch envelope list!" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    }

};

module.exports = new EnvelopeController();
