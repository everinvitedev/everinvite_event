
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const contactUsRepo = require("../contactUs/repositories/contactUs.repository");
const contactUsCmsRepo = require("../contactUsCms/repositories/contactUsCms.repository");
const settingsRepo = require("../settings/repositories/settings.repository");


class ContactUsController {
    constructor() { }

    /* @Method: submit
    // @Description:contact us submit details
    */
    async submit(req, res) {
        try {
            if (_.isEmpty(req.body.email) || req.body.email.trim() === '') {
                return requestHandler.throwError(400, 'Bad Request', 'Invalid Request!, Email is required')();
            }

            req.body.fullName = req.body.fullName ? req.body.fullName : ''
            const name = req.body.fullName.trim().split(' ');
            const firstName = name[0];
            const lastName = name.slice(1).join(' ') || '';
            req.body.firstName = firstName;
            req.body.lastName = lastName;

            let submitContactDetails = await contactUsRepo.save(req.body);
            if (!_.isEmpty(submitContactDetails)) {
                return requestHandler.sendSuccess(res, "Contact Us submitted successfully.")(submitContactDetails);
            } else {
                return  requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')();
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };

    async details(req, res) {
        try {
            let getContactDetails = await contactUsCmsRepo.getByField({ isDeleted: false, "status": "Active" });
            let getSettingsData = await settingsRepo.getByField({ isDeleted: false });
            if (!_.isEmpty(getContactDetails)) {
                let responseData = {
                    getContactDetails,
                    getSettingsData
                }
                return requestHandler.sendSuccess(res, "Contact Us fetched successfully.")(responseData);
            } else {
                return requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')();
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    }

};

module.exports = new ContactUsController();
