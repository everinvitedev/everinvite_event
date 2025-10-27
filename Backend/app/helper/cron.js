const mongoose = require('mongoose');
const cron = require('node-cron');
const { async } = require('q');
const moment = require('moment');
const userRepo = require("../modules/user/repositories/user.repository.js");
const recipientRepo = require("../modules/recipient/repositories/recipient.repository");
const templateRepo = require("../modules/card_template_management/repositories/card_template_management.repository");
const settingsRepo = require("settings/repositories/settings.repository");
const cardBookingRepo = require("../modules/card_booking/repositories/card_booking.repository");
const cardEnvelopeRepo = require('../modules/card/repositories/card_envelope.repository');
const cardEnvelopeEventRepo = require('../modules/card/repositories/card_envelope_event.repository');
const multipleCardEnvelopeRepo = require('../modules/card/repositories/multiple_card_envelope.repository');
var randomstring = require("randomstring");
const twilioHelper = require('../helper/twilloHelper.js');
const { events } = require('../modules/user/models/user.model.js');



class cornJob {
    constructor() {
    }


    async sendCardOnDesiredDate() {
        try {
            const currentDate = new Date();
            const startOfDay = new Date(currentDate.setHours(0, 0, 0, 0));
            const endOfDay = new Date(startOfDay).setHours(23, 59, 59, 999);

            let filtered_bookings = await cardBookingRepo.getAllByField({ 'card_sending_date': { $gte: startOfDay, $lt: endOfDay }, "isDeleted": false });

            if (!_.isEmpty(filtered_bookings) && !_.isNull(filtered_bookings)) {
                for (let x = 0; x < filtered_bookings.length; x++) {
                    let recipientIds = filtered_bookings[x].recipient_ids;
                    let cardType = filtered_bookings[x].sending_type

                    if (cardType === "single") {
                        await sendEmailAndSMSToRecipientsCron(cardType, recipientIds, filtered_bookings[x].card_envelope_id, filtered_bookings[x].multiple_details_link);
                    } else {
                        await sendEmailAndSMSToRecipientsCron(cardType, recipientIds, filtered_bookings[x].multiple_card_envelope_id, filtered_bookings[x].multiple_details_link);
                    }
                }

            } else {
                console.log('No bookings available for sending email ====>');
            }
        } catch (e) {
            console.log('Error sending customized card at particular date :-', e);
            throw e;
        }
    };




    async sendInvitationReminder() {
        try {
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);

            const startOfDay = new Date(tomorrow.setHours(0, 0, 0, 0));
            const endOfDay = new Date(tomorrow.setHours(23, 59, 59, 999));

            const filtered_events = await cardEnvelopeEventRepo.getAllNextDayInvitations(startOfDay, endOfDay);
            console.log("filtered_events -->", filtered_events);

            // process.exit();
            
            if (!_.isEmpty(filtered_events) && !_.isNull(filtered_events)) {
                for (let x = 0; x < filtered_events.length; x++) {
                    let recipientIds = filtered_events[x].recipient_ids;

                    await sendInvitationReminderEmailAndSMSToRecipientsCron(recipientIds, filtered_events[x].card_envelope_id, filtered_events[x].event_name, filtered_events[x].event_date, filtered_events[x].event_location);
                }
            }
        } catch (e) {
            console.log('Error sending invitation reminder 1 day before :-', e);
            throw e;
        }
    };

}

module.exports = new cornJob();





async function sendEmailAndSMSToRecipientsCron(cardType, recipientsArr, cardEnvelopeId, multiple_details_link) {
    try {
        let allRecipeints = await recipientRepo.getAllByField({ '_id': { $in: recipientsArr }, 'isCoHost': false, 'isRemovedFromEvent': false, 'isDeleted': false });
        let allCoHosts = await recipientRepo.getAllByField({ '_id': { $in: recipientsArr }, 'isCoHost': true, 'isRemovedFromEvent': false, 'isDeleted': false });
        let cardEnvelope;
        let hostUser;

        if (cardType === 'single') {
            cardEnvelope = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeId));
            hostUser = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelope.user_id));
        } else {
            cardEnvelope = await multipleCardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeId));
            hostUser = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelope.host_id));
        }

        let template = await templateRepo.getById(mongoose.Types.ObjectId(cardEnvelope.template_id));
        let setting_data = await settingsRepo.getByField({ 'isDeleted': false });
        let url;
        let emailData;
        let smsText;

        if (allCoHosts && allCoHosts.length > 0) {

            for (let a = 0; a < allCoHosts.length; a++) {

                if (template.type === "Invitation") {
                    emailData = {
                        host_name: hostUser.fullName,
                        name: allCoHosts[a].name.trim(),
                        url: process.env.WEB_FRONTEND_URL + 'card/invitation/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allCoHosts[a]._id + '-recipientEmail=' + allCoHosts[a].email,
                        file_type: template.upload_type,
                        file_url: process.env.PRODUCTION_SERVER_BASE_URL + 'uploads/settings/1746441943849_1.png' 
                    };

                    let sendMail = await mailHelper.sendMail(
                        `${hostUser.fullName} <${process.env.FROM_EMAIL}>`,
                        allCoHosts[a].email.trim(),
                       `${allRecipeints[a].name.trim()}, you’re invited 🎉`,
                        "customized-invitation-cohost-card",
                        emailData
                    );
                }

                url = process.env.WEB_FRONTEND_URL + 'card/invitation/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allRecipeints[a]._id + '-recipientEmail=' + allRecipeints[a].email;

                let to_number = allCoHosts[a].number;
                let sms_message = `Great news! ${hostUser.fullName} has invited you to co-host an upcoming event. View details and confirm your participation here: ${url}`;

                if (allCoHosts[a].number && allCoHosts[a].number !== "") {
                    await twilioHelper.sendSMS(to_number, sms_message);
                }
            }
        }

        if (allRecipeints && allRecipeints.length > 0) {

            for (let a = 0; a < allRecipeints.length; a++) {

                if (template.variant === "Premium") {
                    if (template.type === "Greeting") {

                        if (cardType === 'single') {
                            emailData = {
                                name: allRecipeints[a].name.trim(),
                                url: process.env.WEB_FRONTEND_URL + 'card/greeting/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allRecipeints[a]._id,
                                file_type: template.upload_type,
 file_url: process.env.PRODUCTION_SERVER_BASE_URL + 'uploads/settings/1746441943849_1.png'                            };

                            url = process.env.WEB_FRONTEND_URL + 'card/greeting/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allRecipeints[a]._id;
                            smsText = `We are excited to inform you that ${hostUser.fullName} has sent you a personalized greeting card. You can view it by clicking here :- ${url}`;
                        } else {
                            emailData = {
                                name: allRecipeints[a].name.trim(),
                                url: multiple_details_link,
                                file_type: template.upload_type,
 file_url: process.env.PRODUCTION_SERVER_BASE_URL + 'uploads/settings/1746441943849_1.png'                            };

                            url = multiple_details_link
                            smsText = `We are excited to inform you that ${hostUser.fullName} along with a group has sent you a customized greeting card. You can view it by clicking here :- ${url}`;
                        }

                        // Sending the email ===============================================>
                        let sendMail = await mailHelper.sendMail(
                            `${hostUser.fullName} <${process.env.FROM_EMAIL}>`,
                            allRecipeints[a].email.trim(),
                            `${hostUser.fullName} sent you a Greeting Card!`,
                            "customized-greeting-card",
                            emailData
                        );


                        // Sending the SMS ===============================================>
                        let to_number = allRecipeints[a].number;
                        let sms_message = smsText;

                        if (allRecipeints[a].number && allRecipeints[a].number !== "") {
                            await twilioHelper.sendSMS(to_number, sms_message);
                        }

                    } else {
                        emailData = {
                            name: allRecipeints[a].name.trim(),
                            url: process.env.WEB_FRONTEND_URL + 'card/invitation/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allRecipeints[a]._id + '-recipientEmail=' + allRecipeints[a].email,
                            file_type: template.upload_type,
 file_url: process.env.PRODUCTION_SERVER_BASE_URL + 'uploads/settings/1746441943849_1.png'                        };

                        url = process.env.WEB_FRONTEND_URL + 'card/invitation/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allRecipeints[a]._id + '-recipientEmail=' + allRecipeints[a].email;
                        smsText = `We are excited to inform you that ${hostUser.fullName} has invited you to an event. Kindly view the complete details and send your response by clicking here :- ${url}`;

                        // Sending the email =============================================>
                        let sendMail = await mailHelper.sendMail(
                            `${hostUser.fullName} <${process.env.FROM_EMAIL}>`,
                            allRecipeints[a].email.trim(),
                              `${allRecipeints[a].name.trim()}, you’re invited 🎉`,
                            "customized-invitation-card",
                            emailData
                        );


                        // Sending the SMS ====================================>
                        let to_number = allRecipeints[a].number;
                        let sms_message = smsText;

                        if (allRecipeints[a].number && allRecipeints[a].number !== "") {
                            await twilioHelper.sendSMS(to_number, sms_message);
                        }
                    }
                } else {
                    if (template.type === "Greeting") {

                        if (cardType === 'single') {
                            emailData = {
                                name: allRecipeints[a].name.trim(),
                                url: process.env.WEB_FRONTEND_URL + 'card/greeting/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allRecipeints[a]._id,
                                file_type: template.upload_type,
 file_url: process.env.PRODUCTION_SERVER_BASE_URL + 'uploads/settings/1746441943849_1.png'                            };
                        } else {
                            emailData = {
                                name: allRecipeints[a].name.trim(),
                                url: multiple_details_link,
                                file_type: template.upload_type,
 file_url: process.env.PRODUCTION_SERVER_BASE_URL + 'uploads/settings/1746441943849_1.png'                            };
                        }

                        let sendMail = await mailHelper.sendMail(
                            `${hostUser.fullName} <${process.env.FROM_EMAIL}>`,
                            allRecipeints[a].email.trim(),
                            `${hostUser.fullName} sent you a Greeting Card!`,
                            "customized-greeting-card",
                            emailData
                        );
                    } else {
                        emailData = {
                            name: allRecipeints[a].name.trim(),
                            url: process.env.WEB_FRONTEND_URL + 'card/invitation/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allRecipeints[a]._id + '-recipientEmail=' + allRecipeints[a].email,
                            file_type: template.upload_type,
                            file_url: process.env.PRODUCTION_SERVER_BASE_URL + 'uploads/settings/1746441943849_1.png' 
                        };

                        let sendMail = await mailHelper.sendMail(
                            `${hostUser.fullName} <${process.env.FROM_EMAIL}>`,
                            allRecipeints[a].email.trim(),
                              `${allRecipeints[a].name.trim()}, you’re invited 🎉`,
                            "customized-invitation-card",
                            emailData
                        );
                    }
                }

                // console.log(`Is mail sent to user ${allRecipeints[a].name}--->`, sendMail);
            }

        } else {
            // return requestHandler.sendError(req, res, { status: 400, message: "No recipients available!" });
            console.log("No recipients available!")
        }
    } catch (e) {
        console.log("Error while sending emails -->", e);

        return e;
    }
}



async function sendInvitationReminderEmailAndSMSToRecipientsCron(recipientsArr, cardEnvelopeId, eventName, eventDate, eventLocation) {
    try {
        let allRecipeints = await recipientRepo.getAllByField({ '_id': { $in: recipientsArr }, 'isRemovedFromEvent': false, 'isDeleted': false });
        let allCoHosts = await recipientRepo.getAllByField({ '_id': { $in: recipientsArr }, 'isCoHost': true, 'isRemovedFromEvent': false, 'isDeleted': false });
        let cardEnvelope = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeId));
        let cardEnvelopeEventData = await cardEnvelopeEventRepo.getByField({ 'card_envelope_id': mongoose.Types.ObjectId(cardEnvelope._id), 'isCancelled': false, 'isDeleted': false });
        let eventHost = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelopeEventData.user_id));
        let template = await templateRepo.getById(mongoose.Types.ObjectId(cardEnvelope.template_id));
        let emailData;
        let smsText;

        if (eventHost && eventHost._id) {
            emailData = {
                name: eventHost.fullName,
                event_name: eventName,
                event_date: moment(eventDate).format('MMMM Do YYYY, dddd'),
                event_location: eventLocation,
                url: url_dashboard
            }

            await mailHelper.sendMail(`${hostUser.fullName} <${process.env.FROM_EMAIL}>`, eventHost.email.trim(), `Invitation Reminder for ${eventName}`, "invitation-reminder-host", emailData);
        }

        if (allCoHosts && allCoHosts.length > 0) {
            for (let i = 0; i < allCoHosts.length; i++) {
                if (template.type === "Invitation" && template.variant === "Premium") {
                    emailData = {
                        name: allCoHosts[i].name.trim(),
                        event_name: eventName,
                        event_date: moment(eventDate).format('MMMM Do YYYY, dddd'),
                        event_location: eventLocation
                    };

                    smsText = `Reminder: You're co-hosting the event "${eventName}" tomorrow (${eventDate}) at ${eventLocation}. Please ensure you're ready to support the host and the event team.`;

                    await mailHelper.sendMail(`${hostUser.fullName} <${process.env.FROM_EMAIL}>`, allCoHosts[i].email.trim(), `Invitation Reminder || ${project_name}`, "invitation-reminder-cohost", emailData);

                    let to_number = allCoHosts[i].number;
                    let sms_message = smsText;

                    if (allCoHosts[i].number && allCoHosts[i].number !== "") {
                        await twilioHelper.sendSMS(to_number, sms_message);
                    }
                } else if (template.type === "Invitation" && template.variant === "Free") {
                    emailData = {
                        name: allCoHosts[i].name.trim(),
                        event_name: eventName,
                        event_date: moment(eventDate).format('MMMM Do YYYY, dddd'),
                        event_location: eventLocation,
                        url: url_dashboard

                    };

                    await mailHelper.sendMail(`${hostUser.fullName} <${process.env.FROM_EMAIL}>`, allCoHosts[i].email.trim(), `Invitation Reminder for ${eventName}`, "invitation-reminder-cohost", emailData);
                } else {
                    console.log("No email or SMS needed to be sent in this scenario !!!!!!")
                }
            }
        }

        if (allRecipeints && allRecipeints.length > 0) {
            for (let a = 0; a < allRecipeints.length; a++) {
                if (template.variant === "Premium") {
                    emailData = {
                        name: allRecipeints[a].name.trim(),
                        event_name: eventName,
                        event_date: moment(eventDate).format('MMMM Do YYYY, dddd'),
                        event_location: eventLocation,
                         url: url_dashboard
                    };

                    smsText = `You have an upcoming invitation to an event: "${eventName}". It will take place on ${eventDate} at ${eventLocation}.`;

                    let sendMail = await mailHelper.sendMail(`${hostUser.fullName} <${process.env.FROM_EMAIL}>`, allRecipeints[a].email.trim(), `Invitation Reminder for ${eventName}`, "invitation-reminder", emailData);

                    let to_number = allRecipeints[a].number;
                    let sms_message = smsText;

                    if (allRecipeints[a].number && allRecipeints[a].number !== "") {
                        await twilioHelper.sendSMS(to_number, sms_message);
                    }
                } else {
                    emailData = {
                        name: allRecipeints[a].name.trim(),
                        event_name: eventName,
                        event_date: moment(eventDate).format('MMMM Do YYYY, dddd'),
                        event_location: eventLocation,
                        url: url_dashboard

                    };

                    let sendMail = await mailHelper.sendMail(`${hostUser.fullName} <${process.env.FROM_EMAIL}>`, allRecipeints[a].email.trim(), `Invitation Reminder for ${eventName}`, "invitation-reminder", emailData);
                }
            }

        } else {
            console.log("No recipients available!")
        }
    } catch (e) {
        console.log("Error while sending emails -->", e);
        return e;
    }
}