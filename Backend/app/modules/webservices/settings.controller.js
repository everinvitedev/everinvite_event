const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const fs = require('fs');
const settingRepo = require('settings/repositories/settings.repository');



class SettingController {
    constructor() { }


    /* @Method: details
    // @Description: Admin Setting Details
    */
    async details(req, res) {
        try {
            let details = await settingRepo.getByField({ isDeleted: false });

            if (!_.isEmpty(details) && !_.isNull(details)) {
                return requestHandler.sendSuccess(res, "Setting details fetched successfully.")(details);
            } else {
                return requestHandler.sendError(req, res, { status: 404, message: "Unable to fetch setting details at this moment! Please try again later" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };

};

module.exports = new SettingController();