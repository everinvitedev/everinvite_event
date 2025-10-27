const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const userRepo = require("user/repositories/user.repository");
const eventRegistrationRepo = require("event_registration/repositories/event_registration.repository");
const moment = require('moment');

class EventRegistrationController {
    constructor() { }

    async addEventRegistration(req, res) {
        try {
            console.log(req.body,"all data");
            
            req.body.user_id = req.body.user_id;
            req.body.event_title = req.body.event_title ? req.body.event_title.trim() : '';
            req.body.event_summary = req.body.event_summary ? req.body.event_summary.trim() : '';
            req.body.event_date = moment(req.body.event_date).format('YYYY-MM-DD');
            req.body.event_startTime = req.body.event_startTime ? req.body.event_startTime : 0;
            req.body.event_endTime = req.body.event_endTime ? req.body.event_endTime : 0;
            req.body.event_location = req.body.event_location ? req.body.event_location.trim() : '';
            if (req.body.customQuestions) {
                try {
                    if (typeof req.body.customQuestions === 'string') {
                        req.body.customQuestions = JSON.parse(req.body.customQuestions);
                    }
                } catch (err) {
                    console.error("Error parsing customQuestions JSON:", err);
                    req.body.customQuestions = [];
                }
            }
            req.body.ticketType = req.body.ticketType ? req.body.ticketType.trim() : '';
            req.body.ticketName = req.body.ticketName ? req.body.ticketName.trim() : '';
            req.body.ticketAvailable = req.body.ticketAvailable ? req.body.ticketAvailable : 0;
            req.body.ticketPrice = req.body.ticketPrice ? req.body.ticketPrice : 0;
            req.body.salesStartDate = moment(req.body.salesStartDate).format('YYYY-MM-DD');
            req.body.salesStartTime = req.body.salesStartTime ? req.body.salesStartTime : 0;
            req.body.salesEndDate = moment(req.body.salesEndDate).format('YYYY-MM-DD');
            req.body.salesEndTime = req.body.salesEndTime ? req.body.salesEndTime : 0;
            req.body.showSalesDates = req.body.showSalesDates ? req.body.showSalesDates : false;
            req.body.ticketDescription = req.body.ticketDescription ? req.body.ticketDescription.trim() : '';
            req.body.organizerName = req.body.organizerName ? req.body.organizerName.trim() : '';
            req.body.organizerEmail = req.body.organizerEmail ? req.body.organizerEmail.trim() : '';
            req.body.absorbFees = req.body.absorbFees ? req.body.absorbFees : false;
            req.body.event_imageUrl = req.files ? req.files[0].filename : "";
            let saveEventRegistration = await eventRegistrationRepo.save(req.body);
            if (saveEventRegistration) {
                return requestHandler.sendSuccess(res, "Event created successfully")(saveEventRegistration);
            }
            else {
                return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to create event at this moment!" });
            }

        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    }
    
    
        async getEventRegistration(req, res) {
            try {
                let eventEnvelopeData = await eventRegistrationRepo.getByUserId(req.params.user_id);
    
                if (eventEnvelopeData && eventEnvelopeData.length > 0) {
                        return requestHandler.sendSuccess(res, "All Events fetched successfully")(eventEnvelopeData);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oopss, No Event registrations" });
                }
            } catch (error) {
                return requestHandler.sendError(req, res, error);
            }
        };

         async getEventRegistrationDetails(req, res) {
            try {
                let eventEnvelopeData = await eventRegistrationRepo.getById(req.params.id);
                console.log(eventEnvelopeData,req.params.id,"data");
                
    
                if (eventEnvelopeData) {
                        return requestHandler.sendSuccess(res, "Events details fetched")(eventEnvelopeData);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oopss, No events data" });
                }
            } catch (error) {
                return requestHandler.sendError(req, res, error);
            }
        };
}

module.exports = new EventRegistrationController();
