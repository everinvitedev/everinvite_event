
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const cmsRepo = require("../cms/repositories/cms.repository");



class CmsManagementController {
    constructor() { }

    /* @Method: Cms
    // @Description: cms details by slug
    */
    async details(req, res) {
        try {

            let cmsDetails = await cmsRepo.getByField({ isDeleted: false, slug: req.params.slug });

            if (!_.isEmpty(cmsDetails)) {
                return requestHandler.sendSuccess(res, "Cms details fetched successfully.")(cmsDetails);
            } else {
                return requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')();
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };

};

module.exports = new CmsManagementController();
