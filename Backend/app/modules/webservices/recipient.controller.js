const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const fs = require('fs');
const jwt = require('jsonwebtoken');
const roleRepo = require("role/repositories/role.repository");
const userRepo = require("user/repositories/user.repository");
const cardEnvelopeRepo = require('card/repositories/card_envelope.repository');
const attendingUserRepo = require('attending_user/repositories/attending_user.repository');
const multipleCardEnvelopeRepo = require('card/repositories/multiple_card_envelope.repository');
const recipientRepo = require("recipient/repositories/recipient.repository");
const userContactRepo = require("../user_contact/repositories/user_contact.repository");
const templateRepo = require("card_template_management/repositories/card_template_management.repository");
const cardBookingRepo = require("card_booking/repositories/card_booking.repository");
const chatRoomRepo = require("chat/repositories/chat_room.repository");
const settingsRepo = require("settings/repositories/settings.repository");
const { isArray } = require('underscore');
var randomstring = require("randomstring");



class RecipientController {
    constructor() { }



    /* @Method: addRecipient
    // @Description: Add Recipients
    */
    async addRecipient(req, res) {
        try {
            if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                return requestHandler.sendError(req, res, { status: 404, message: "Card envelope Id is required!" });
            };

            if (!_.has(req.body, "recipient_type") || (_.has(req.body, "recipient_type") && (_.isUndefined(req.body.recipient_type) || _.isNull(req.body.recipient_type) || _.isEmpty(req.body.recipient_type)))) {
                return requestHandler.sendError(req, res, { status: 404, message: "Recipient type is required!" });
            };

            let loggedInUser = await userRepo.getByField({ '_id': mongoose.Types.ObjectId(req.user._id), 'isDeleted': false });

            if (req.body.recipient_type === "Normal") {
                let cardEnvelopeData = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_id));

                if (_.has(req.body, "isGuestListVisible") && req.body.isGuestListVisible !== null && req.body.isGuestListVisible !== "") {
                    await cardEnvelopeRepo.updateById({ "isGuestListVisible": req.body.isGuestListVisible }, cardEnvelopeData._id);
                    // return requestHandler.sendSuccess(res, "Guest List visible updated successfully")(updData);
                }

                if (_.has(req.body, "recipients_arr") && isArray(req.body.recipients_arr)) {
                    const processedData = req.body.recipients_arr.map(item => {
                        item.added_by_user_id = loggedInUser._id;
                        item.card_envelope_id = cardEnvelopeData._id;
                        item.name = item.name ? item.name.trim() : '';
                        item.number = item.number ? item.number.trim() : '';
                        item.email = item.email ? item.email.trim().toLowerCase() : '';
                        item.type = 'Global';
                        item.message = '';

                        return item;
                    });

                    let saveRecipients = await recipientRepo.saveMany(processedData, cardEnvelopeData._id);

                    if (!_.isEmpty(saveRecipients)) {
                        const contactData = req.body.recipients_arr.map(item => {
                            item.user_id = loggedInUser._id;
                            item.fullName = item.name ? item.name.trim() : '';
                            item.phone = item.number ? item.number.trim() : '';
                            item.email = item.email ? item.email.trim().toLowerCase() : '';

                            return item;
                        });

                        let saveContacts = await userContactRepo.saveMany(contactData, loggedInUser._id);

                        if (!_.isEmpty(saveContacts)) {
                            return requestHandler.sendSuccess(res, "Recipients & contacts added successfully")(saveRecipients);
                        } else {
                            return requestHandler.sendSuccess(res, "Recipients added successfully")(saveRecipients);
                        }
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Unable to add recipients at this moment!" });
                    }
                }
            } else if (req.body.recipient_type === "Group") {
                let cardEnvelopeData = await multipleCardEnvelopeRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_id));

                if (_.has(req.body, "recipients_arr") && isArray(req.body.recipients_arr)) {
                    const processedData = req.body.recipients_arr.map(item => {
                        item.added_by_user_id = loggedInUser._id;
                        item.multiple_card_envelope_id = cardEnvelopeData._id;
                        item.name = item.name ? item.name.trim() : '';
                        item.number = item.number ? item.number.trim() : '';
                        item.email = item.email ? item.email.trim().toLowerCase() : '';
                        item.type = '';
                        item.message = '';

                        return item;
                    });

                    let saveRecipients = await recipientRepo.saveMany(processedData, cardEnvelopeData._id);

                    if (!_.isEmpty(saveRecipients)) {
                        const contactData = req.body.recipients_arr.map(item => {
                            item.user_id = loggedInUser._id;
                            item.fullName = item.name ? item.name.trim() : '';
                            item.phone = item.number ? item.number.trim() : '';
                            item.email = item.email ? item.email.trim().toLowerCase() : '';

                            return item;
                        });

                        let saveContacts = await userContactRepo.saveMany(contactData, loggedInUser._id);
                        if (!_.isEmpty(saveContacts)) {
                            return requestHandler.sendSuccess(res, "Recipients & contacts added successfully")(saveRecipients);
                        } else {
                            return requestHandler.sendSuccess(res, "Recipients added successfully")(saveRecipients);
                        }
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Unable to add recipients at this moment!" });
                    }
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Please enter a proper recipient type!" });
            }
        } catch (error) {
            console.log("Err -->", error);
            return requestHandler.sendError(req, res, error);
        }
    };







    /* @Method: listOfRecipients
    // @Description: List of Recipients
    */
    async listOfRecipients(req, res) {
        try {
            let allRecipients = await recipientRepo.getAllByField({ 'added_by_user_id': mongoose.Types.ObjectId(req.user._id), 'isCoHost': false, 'isDeleted': false })

            if (!_.isEmpty(allRecipients) && allRecipients.length > 0) {
                return requestHandler.sendSuccess(res, "Recipient list fetched successfully")(allRecipients);
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Unable to fetch list of recipients at this moment!" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };




    /* @Method: detailsOfRecipient
    // @Description: Details of Recipient
    */
    async detailsOfRecipient(req, res) {
        try {
            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

            let recipient = await recipientRepo.getByField({ 'card_envelope_id': mongoose.Types.ObjectId(req.query.card_envelope_id), 'email': user.email.trim(), 'isDeleted': false });

            if (recipient && recipient._id) {
                let recipientData = await recipientRepo.getById(recipient._id);

                if (!_.isEmpty(recipientData) && recipientData._id) {
                    return requestHandler.sendSuccess(res, "Recipient details fetched successfully")(recipientData);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Unable to fetch details of recipient at this moment!" });
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Oopss! No recipient found with this email address." });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    /* @Method: updateRecipientMessage
    // @Description: Update Recipient Message
    */
    async updateRecipientMessage(req, res) {
        try {
            const processedData = req.body.recipients_arr.map(item => {
                item.type = item.type || '';
                item.message = item.message || '';
                item.text = item.text || '';
                item.text_color = item.text_color || '';

                return item;
            });

            let updateRecipients = await recipientRepo.updateMany(processedData);

            if (updateRecipients) {
                return requestHandler.sendSuccess(res, "Recipient messages added successfully")();
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Unable to add recipient messages at this moment!" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    /* @Method: editRecipient
    // @Description: Update Recipient
    */
    async editRecipient(req, res) {
        try {
            if (!_.has(req.body, "recipient_id") || (_.has(req.body, "recipient_id") && (_.isUndefined(req.body.recipient_id) || _.isNull(req.body.recipient_id) || _.isEmpty(req.body.recipient_id)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Recipient Id is required!" });
            };

            let recipientData = await recipientRepo.getById(mongoose.Types.ObjectId(req.body.recipient_id));
            if (recipientData && recipientData._id) {

                if (_.has(req.body, 'name') && req.body.name !== '') {
                    req.body.name = req.body.name.trim();
                }

                if (_.has(req.body, 'number') && req.body.number !== '') {
                    req.body.number = req.body.number.trim();
                }

                if (_.has(req.body, 'email') && req.body.email !== '') {
                    req.body.email = req.body.email.trim().toLowerCase();
                }

                let updateRecipient = await recipientRepo.updateById(req.body, recipientData._id);
                if (updateRecipient) {
                    return requestHandler.sendSuccess(res, "Recipient updated successfully")(updateRecipient);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Sorry, unable to update recipient at this moment!" });
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "No recipient found! Please provide correct Id" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };






    /* @Method: deleteRecipient
    // @Description: Delete a Recipient
    */
    async deleteRecipient(req, res) {
        try {
            let recipientData = await recipientRepo.getById(mongoose.Types.ObjectId(req.query.recipient_id));
            if (recipientData && recipientData._id) {
                await recipientRepo.delete(recipientData._id);

                return requestHandler.sendSuccess(res, "Recipient deleted successfully")();
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "No recipient found! Please provide correct Id" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };



    /* @Method: addRecipientLater
    // @Description: Add Recipients later On after the invitation
    */
    async addRecipientLater(req, res) {
        try {
            if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                return requestHandler.sendError(req, res, { status: 404, message: "Card envelope Id is required!" });
            };

            let loggedInUser = await userRepo.getByField({ '_id': mongoose.Types.ObjectId(req.user._id), 'isDeleted': false });

            let cardEnvelopeData = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_id));
            let template = await templateRepo.getById(mongoose.Types.ObjectId(cardEnvelopeData.template_id));
            let bookingData = await cardBookingRepo.getByField({ 'card_envelope_id': cardEnvelopeData._id, 'isDeleted': false });
            var existing_recipient_ids = bookingData.recipient_ids;
            var new_recipient_ids = [];

            if (_.has(req.body, "recipients_arr") && isArray(req.body.recipients_arr)) {

                const processedData = req.body.recipients_arr.map(item => {
                    item.added_by_user_id = loggedInUser._id;
                    item.card_envelope_id = cardEnvelopeData._id;
                    item.name = item.name ? item.name.trim() : '';
                    item.number = item.number ? item.number.trim() : '';
                    item.email = item.email ? item.email.trim().toLowerCase() : '';
                    item.type = '';
                    item.message = '';

                    return item;
                });

                let saveRecipients = await recipientRepo.saveMany(processedData, cardEnvelopeData._id);

                if (!_.isEmpty(saveRecipients)) {

                    for (let x = 0; x < saveRecipients.length; x++) {
                        new_recipient_ids.push(saveRecipients[x]._id);
                        existing_recipient_ids.push(saveRecipients[x]._id);
                    }

                    await cardBookingRepo.updateById({ 'recipient_ids': existing_recipient_ids }, bookingData._id);

                    if (template.variant === "Premium") {
                        sendEmailAfterwards(req, res, template._id, new_recipient_ids, cardEnvelopeData._id);

                        sendSMSAfterwards(req, res, template._id, new_recipient_ids, cardEnvelopeData._id);
                    } else {
                        sendEmailAfterwards(req, res, template._id, new_recipient_ids, cardEnvelopeData._id);
                    }

                    return requestHandler.sendSuccess(res, "Recipients added and emails have been sent successfully.")(saveRecipients);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Unable to add recipients due to duplicate records!" });
                }
            }
        } catch (error) {
            console.log("Err -->", error);
            return requestHandler.sendError(req, res, error);
        }
    };





    /* @Method: addCoHostLater
    // @Description: Add Recipients later On after the invitation
    */
    async addCoHostLater(req, res) {
        try {
            if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                return requestHandler.sendError(req, res, { status: 404, message: "Card envelope Id is required!" });
            };

            let loggedInUser = await userRepo.getByField({ '_id': mongoose.Types.ObjectId(req.user._id), 'isDeleted': false });

            let cardEnvelopeData = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_id));
            let template = await templateRepo.getById(mongoose.Types.ObjectId(cardEnvelopeData.template_id));
            let bookingData = await cardBookingRepo.getByField({ 'card_envelope_id': cardEnvelopeData._id, 'isDeleted': false });
            var existing_recipient_ids = bookingData.recipient_ids;
            var new_recipient_ids = [];

            if (_.has(req.body, "co_hosts_arr") && isArray(req.body.co_hosts_arr)) {

                const processedData = req.body.co_hosts_arr.map(item => {
                    item.added_by_user_id = loggedInUser._id;
                    item.card_envelope_id = cardEnvelopeData._id;
                    item.name = item.name ? item.name.trim() : '';
                    item.number = item.number ? item.number.trim() : '';
                    item.email = item.email ? item.email.trim().toLowerCase() : '';
                    item.type = '';
                    item.message = '';
                    item.isCoHost = true

                    return item;
                });

                let saveCoHosts = await recipientRepo.saveMany(processedData, cardEnvelopeData._id);


                if (!_.isEmpty(saveCoHosts)) {

                    for (let x = 0; x < saveCoHosts.length; x++) {
                        new_recipient_ids.push(saveCoHosts[x]._id);
                        existing_recipient_ids.push(saveCoHosts[x]._id);
                    }

                    await cardBookingRepo.updateById({ 'recipient_ids': existing_recipient_ids }, bookingData._id);

                    if (template.variant === "Premium") {
                        sendCoHostEmailAfterwards(req, res, template._id, new_recipient_ids, cardEnvelopeData._id);

                        sendCoHostSMSAfterwards(req, res, template._id, new_recipient_ids, cardEnvelopeData._id);
                    } else {
                        sendCoHostEmailAfterwards(req, res, template._id, new_recipient_ids, cardEnvelopeData._id);
                    }

                    return requestHandler.sendSuccess(res, "Co hosts added successfully. Emails will be sent shortly to them.")(saveCoHosts);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Unable to add co hosts due to duplicate records!" });
                }
            }
        } catch (error) {
            console.log("Err -->", error);
            return requestHandler.sendError(req, res, error);
        }
    };




    /* @Method: deleteRecipientLater
    // @Description: Delete a Recipient Later
    */
    async deleteRecipientLater(req, res) {
        try {
            if (!_.has(req.body, "email") || (_.has(req.body, "email") && (_.isUndefined(req.body.email) || _.isNull(req.body.email) || _.isEmpty(req.body.email)))) {
                return requestHandler.sendError(req, res, { status: 404, message: "Recipient's email is required!" });
            };

            if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                return requestHandler.sendError(req, res, { status: 404, message: "Card envelope Id is required!" });
            };

            if (!_.has(req.body, "card_envelope_event_id") || (_.has(req.body, "card_envelope_event_id") && (_.isUndefined(req.body.card_envelope_event_id) || _.isNull(req.body.card_envelope_event_id) || _.isEmpty(req.body.card_envelope_event_id)))) {
                return requestHandler.sendError(req, res, { status: 404, message: "Card envelope event Id is required!" });
            };

            let recipientData = await recipientRepo.getByField({ 'email': req.body.email.trim(), 'card_envelope_id': mongoose.Types.ObjectId(req.body.card_envelope_id), 'isDeleted': false });

            if (recipientData && recipientData._id) {
                let bookingData = await cardBookingRepo.getByField({ 'card_envelope_id': mongoose.Types.ObjectId(req.body.card_envelope_id), 'isDeleted': false });

                if (bookingData && bookingData._id) {
                    await cardBookingRepo.updateById({ $pull: { 'recipient_ids': recipientData._id } }, bookingData._id);

                    let chatRoom = await chatRoomRepo.getByField({ 'card_envelope_event_id': mongoose.Types.ObjectId(req.body.card_envelope_event_id), 'isDeleted': false });
                    let userDetails = await userRepo.getByField({ 'email': recipientData.email, 'status': 'Active', 'isDeleted': false });
                    if (chatRoom && chatRoom._id) {
                        // If chat room is created =============================================================
                        if (userDetails && userDetails._id) {
                            if (chatRoom.participants.includes(userDetails._id)) {
                                await chatRoomRepo.updateById({ $pull: { 'participants': userDetails._id } }, chatRoom._id);
                            }

                            await recipientRepo.updateById({ 'isRemovedFromEvent': true }, recipientData._id);

                            let attendingData = await attendingUserRepo.getByField({ 'card_envelope_id': mongoose.Types.ObjectId(req.body.card_envelope_id), 'user_id': userDetails._id, 'isDeleted': false });
                           
                            if (attendingData?._id) {
                                await attendingUserRepo.updateById({ 'isRemovedFromEvent': true }, attendingData._id);
                            }
                            return requestHandler.sendSuccess(res, "Recipient has been removed successfully from this event.")();
                        } else {
                            return requestHandler.sendError(req, res, { status: 400, message: "Oops!! Something went wrong. Unable to find the user details with this email." });
                        }
                    } else {
                        // If chat room is not created =============================================================
                        await recipientRepo.updateById({ 'isRemovedFromEvent': true }, recipientData._id);

                        let attendingData = await attendingUserRepo.getByField({ 'card_envelope_id': mongoose.Types.ObjectId(req.body.card_envelope_id), 'user_id': userDetails._id, 'isDeleted': false });
                    
                        if (attendingData?._id) {
                            await attendingUserRepo.updateById({ 'isRemovedFromEvent': true }, attendingData._id);
                        }

                        return requestHandler.sendSuccess(res, "Recipient has been removed successfully from this event.")();

                        // return requestHandler.sendError(req, res, { status: 400, message: "No chat room found! Please provide correct Card Envelope Event Id" });
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "No booking found! Please provide correct Card Envelope Id" });
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "No recipient found with this email! Please provide the correct one." });
            }
        } catch (error) {
            console.log("Err -->", error);

            return requestHandler.sendError(req, res, error);
        }
    };


};

module.exports = new RecipientController();




async function sendEmailAfterwards(req, res, templateId, recipientsArr, cardEnvelopeId) {
    try {
        let allRecipeints = await recipientRepo.getAllByField({ '_id': { $in: recipientsArr }, 'isDeleted': false });

        let cardEnvelope = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeId));

        let template = await templateRepo.getById(mongoose.Types.ObjectId(templateId));
        let setting_data = await settingsRepo.getByField({ 'isDeleted': false });
        let emailData;

        if (allRecipeints && allRecipeints.length > 0) {

            for (let a = 0; a < allRecipeints.length; a++) {

                if (template.type === "Greeting") {
                    return requestHandler.sendError(req, res, { status: 400, message: "Recipients cannot be added for Greetings from there!" });
                } else {
                    emailData = {
                        name: allRecipeints[a].name.trim(),
                        url: process.env.WEB_FRONTEND_URL + 'card/invitation/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allRecipeints[a]._id + '-recipientEmail=' + allRecipeints[a].email,
                        file_type: template.upload_type,
                file_url: process.env.PRODUCTION_SERVER_BASE_URL + 'uploads/settings/1746441943849_1.png'                    };

                    let sendMail = await mailHelper.sendMail(
                        `${hostUser.fullName} <${process.env.FROM_EMAIL}>`,
                        allRecipeints[a].email.trim(),
                        `${allRecipeints[a].name.trim()}, you’re invited 🎉`,
                        "customized-invitation-card",
                        emailData
                    );
                }

                // console.log(`Is mail sent to user ${allRecipeints[a].name}--->`, sendMail);
            }
        } else {
            return requestHandler.sendError(req, res, { status: 400, message: "No recipients available!" });
        }
    } catch (e) {
        console.log("Error while sending emails -->", e);

        return e;
    }
}


async function sendSMSAfterwards(req, res, templateId, recipientsArr, cardEnvelopeId) {
    try {
        let allRecipeints = await recipientRepo.getAllByField({ '_id': { $in: recipientsArr }, 'isDeleted': false });
        let cardEnvelope = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeId));
        let hostUser = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelope.user_id));
        let template = await templateRepo.getById(mongoose.Types.ObjectId(templateId));
        let url;

        if (allRecipeints && allRecipeints.length > 0) {

            for (let a = 0; a < allRecipeints.length; a++) {

                if (template.type === "Greeting") {
                    return requestHandler.sendError(req, res, { status: 400, message: "Recipients cannot be added for Greetings from there!" });
                } else {
                    url = process.env.WEB_FRONTEND_URL + 'card/invitation/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allRecipeints[a]._id + '-recipientEmail=' + allRecipeints[a].email;

                    let to_number = allRecipeints[a].number;
                    let sms_message = `We are excited to inform you that ${hostUser.fullName} has invited you to an event. Kindly view the complete details and send your response by clicking here :- ${url}`;

                    if (allRecipeints[a].number && allRecipeints[a].number !== "") {
                        await twilioHelper.sendSMS(to_number, sms_message);
                    }
                }
            }
        } else {
            return requestHandler.sendError(req, res, { status: 400, message: "No recipients available!" });
        }
    } catch (e) {
        console.log("Error while sending sms -->", e);
        return e;
    }
}




async function sendCoHostEmailAfterwards(req, res, templateId, recipientsArr, cardEnvelopeId) {
    try {
        let allRecipeints = await recipientRepo.getAllByField({ '_id': { $in: recipientsArr }, 'isCoHost': true, 'isDeleted': false });

        let cardEnvelope = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeId));
        let hostUser = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelope.user_id));

        let template = await templateRepo.getById(mongoose.Types.ObjectId(templateId));
        let setting_data = await settingsRepo.getByField({ 'isDeleted': false });
        let emailData;

        if (allRecipeints && allRecipeints.length > 0) {

            for (let a = 0; a < allRecipeints.length; a++) {

                if (template.type === "Greeting") {
                    return requestHandler.sendError(req, res, { status: 400, message: "Co Hosts cannot be added for Greetings from there!" });
                } else {
                    emailData = {
                        host_name: hostUser.fullName,
                        name: allRecipeints[a].name.trim(),
                        url: process.env.WEB_FRONTEND_URL + 'card/invitation/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allRecipeints[a]._id + '-recipientEmail=' + allRecipeints[a].email,
                        file_type: template.upload_type,
 file_url: process.env.PRODUCTION_SERVER_BASE_URL + 'uploads/settings/1746441943849_1.png'                    };

                    let sendMail = await mailHelper.sendMail(
                        `${hostUser.fullName} <${process.env.FROM_EMAIL}>`,
                        allRecipeints[a].email.trim(),
                        `${allRecipeints[a].name.trim()}, you’re invited 🎉`,
                        "customized-invitation-cohost-card",
                        emailData
                    );
                }

                // console.log(`Is mail sent to user ${allRecipeints[a].name}--->`, sendMail);
            }
        } else {
            return requestHandler.sendError(req, res, { status: 400, message: "No co hosts available!" });
        }
    } catch (e) {
        console.log("Error while sending emails -->", e);

        return e;
    }
}

async function sendCoHostSMSAfterwards(req, res, templateId, recipientsArr, cardEnvelopeId) {
    try {
        let allRecipeints = await recipientRepo.getAllByField({ '_id': { $in: recipientsArr }, 'isCoHost': true, 'isDeleted': false });
        let cardEnvelope = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeId));
        let hostUser = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelope.user_id));
        let template = await templateRepo.getById(mongoose.Types.ObjectId(templateId));
        let url;

        if (allRecipeints && allRecipeints.length > 0) {

            for (let a = 0; a < allRecipeints.length; a++) {

                if (template.type === "Greeting") {
                    return requestHandler.sendError(req, res, { status: 400, message: "Co Hosts cannot be added for Greetings from there!" });
                } else {
                    url = process.env.WEB_FRONTEND_URL + 'card/invitation/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allRecipeints[a]._id + '-recipientEmail=' + allRecipeints[a].email;

                    let to_number = allRecipeints[a].number;
                    let sms_message = `Great news! ${hostUser.fullName} has invited you to co-host an upcoming event. View details and confirm your participation here: ${url}`;

                    if (allRecipeints[a].number && allRecipeints[a].number !== "") {
                        await twilioHelper.sendSMS(to_number, sms_message);
                    }
                }
            }
        } else {
            return requestHandler.sendError(req, res, { status: 400, message: "No co hosts available!" });
        }
    } catch (e) {
        console.log("Error while sending sms -->", e);
        return e;
    }
}