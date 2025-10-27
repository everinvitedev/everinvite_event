
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const fs = require('fs');
const cron = require('node-cron');
const jwt = require('jsonwebtoken');
const userRepo = require("user/repositories/user.repository");
const subcategoryRepo = require("sub_category/repositories/sub_category.repository");
const cardBookingRepo = require("card_booking/repositories/card_booking.repository");
const paymentRepo = require("payment/repositories/payment.repository");
const cardEnvelopeRepo = require('card/repositories/card_envelope.repository');
const multipleCardEnvelopeRepo = require('card/repositories/multiple_card_envelope.repository');
const cardEnvelopeEventRepo = require('card/repositories/card_envelope_event.repository');
const recipientRepo = require("recipient/repositories/recipient.repository");
const templateRepo = require("card_template_management/repositories/card_template_management.repository");
const settingsRepo = require("settings/repositories/settings.repository");
const stripeHelper = require('../../helper/stripe');
var randomstring = require("randomstring");
const cronHelper = require('../../helper/cron.js');
const twilioHelper = require('../../helper/twilloHelper.js');



class CardBookingController {
    constructor() { }


    /* @Method: addCardBooking
    // @Description: Purchase a card and sending it to selected recipients
    */
    async addCardBooking(req, res) {
        try {
            

            if (!_.has(req.body, "type") || (_.has(req.body, "type") && (_.isUndefined(req.body.type) || _.isNull(req.body.type) || _.isEmpty(req.body.type)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Type is required!" });
            };

            if (req.body.type === "Normal") {
                if (req.body.variant === "Premium" && req.body.isCouponApplied == false) {
                    if (!_.has(req.body, "sender_name") || (_.has(req.body, "sender_name") && (_.isUndefined(req.body.sender_name) || _.isNull(req.body.sender_name) || _.isEmpty(req.body.sender_name)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Sender Name is required!" });
                    };

                    if (!_.has(req.body, "card_sending_date") || (_.has(req.body, "card_sending_date") && (_.isUndefined(req.body.card_sending_date) || _.isNull(req.body.card_sending_date) || _.isEmpty(req.body.card_sending_date)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Card Sending Date is required!" });
                    };

                    if (!_.has(req.body, "recipient_ids") && !_.isArray(req.body.recipient_ids)) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Recipient Ids are required!" });
                    }

                    if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Id is required!" });
                    };

                    if (!_.has(req.body, "payment_method") || (_.has(req.body, "payment_method") && (_.isUndefined(req.body.payment_method) || _.isNull(req.body.payment_method) || _.isEmpty(req.body.payment_method)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Payment method Id is required!" });
                    };

                    if (!_.has(req.body, "amount")) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Amount is required!" });
                    };

                    let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));
                    let subcategory=await userRepo.getById(mongoose.Types.ObjectId(req.body.subcategory_id));
                                console.log(subcategory,"sub category");

                    req.body.user_id = req.user ? mongoose.Types.ObjectId(user._id) : null;
                    req.body.card_envelope_id = req.body.card_envelope_id ? mongoose.Types.ObjectId(req.body.card_envelope_id) : null;
                    req.body.multiple_card_envelope_id = req.body.multiple_card_envelope_id ? mongoose.Types.ObjectId(req.body.multiple_card_envelope_id) : null;
                    req.body.sender_name = req.body.sender_name ? req.body.sender_name.trim() : '';
                    req.body.card_sending_date = req.body.card_sending_date ? req.body.card_sending_date : null;
                    req.body.recipient_ids = req.body.recipient_ids ? req.body.recipient_ids : [];
                    req.body.amount = req.body.amount ? parseInt(req.body.amount) : 0;
                    req.body.sending_type = "single";
                    
                    // const paymentMethod = await stripeHelper.createPaymentMethod(req.body.card_number, req.body.card_expiry_month, req.body.card_expiry_year, req.body.cvv);
                    // req.body.payment_method = paymentMethod.id;

                    req.body.payment_method = req.body.payment_method;

                    const payment = await stripeHelper.createPaymentIntent(req.body.amount, user.stripeCustomerId, req.body.payment_method);
                    req.body.payment_intent = payment.id;

                    if ((!(_.isNull(req.body.payment_method) || _.isEmpty(req.body.payment_method)) && !(_.isNull(payment) || _.isEmpty(payment)))) {
                        if (payment.status == 'succeeded') {

                            req.body.status = 'Paid';

                            let saveBooking = await cardBookingRepo.save(req.body);

                            if (!_.isEmpty(saveBooking) && saveBooking._id) {

                                const transObj = {
                                    'user_id': req.body.user_id,
                                    'card_booking_id': saveBooking._id,
                                    'amount': parseInt(req.body.amount),
                                    'stripe_charge_id': payment.latest_charge,
                                    'transaction_type': 'Card Booking',
                                    'status': 'Successful'
                                };


                                await paymentRepo.save(transObj);

                                let cardType = 'single';

                                let currentDate = new Date();
                                let sendingDate = new Date(saveBooking.card_sending_date);

                                sendPaymentEmailToHost(cardType, req.body.card_envelope_id, req.body.multiple_card_envelope_id);

                                sendEmailToHost(cardType, req.body.card_envelope_id, req.body.multiple_card_envelope_id);

                                if (sendingDate.toDateString() === currentDate.toDateString()) {
                                    sendEmailToRecipients(req, res, cardType, saveBooking.recipient_ids, req.body.card_envelope_id, req.body.multiple_card_envelope_id, saveBooking.multiple_details_link,req.body.card_event_name,req.body.subcategory_id);

                                    sendSMSToRecipients(req, res, cardType, saveBooking.recipient_ids, req.body.card_envelope_id, req.body.multiple_card_envelope_id, saveBooking.multiple_details_link);
                                }

                                return requestHandler.sendSuccess(res, "Payment processed successfully.")(saveBooking);
                            } else {
                                return requestHandler.sendError(req, res, { status: 400, message: "Unable to process your booking at this moment! Please try again later" });
                            }
                        } else if (payment.status == 'failed') {
                            req.body.status = 'Failed';

                            let saveBooking = await cardBookingRepo.save(req.body);

                            if (!_.isEmpty(saveBooking) && saveBooking._id) {

                                const transObj = {
                                    'user_id': req.body.user_id,
                                    'card_booking_id': saveBooking._id,
                                    'amount': parseInt(req.body.amount),
                                    'stripe_charge_id': payment.latest_charge,
                                    'transaction_type': 'Card Booking',
                                    'status': 'Failed'
                                };

                                await paymentRepo.save(transObj);

                                return requestHandler.sendSuccess(res, "Oops!! Payment has been failed.")(saveBooking);
                            } else {
                                return requestHandler.sendError(req, res, { status: 400, message: "Unable to process your booking at this moment! Please try again later" });
                            }
                        } else {
                            return requestHandler.sendError(req, res, { status: 400, message: `Payment status from Stripe is :- ${payment.status}. Handle this status properly` });
                        }
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Somthing went wrong! Unable to process the payment" });
                    }
                } else if (req.body.variant === "Premium" && req.body.isCouponApplied == true) {
                    if (!_.has(req.body, "sender_name") || (_.has(req.body, "sender_name") && (_.isUndefined(req.body.sender_name) || _.isNull(req.body.sender_name) || _.isEmpty(req.body.sender_name)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Sender Name is required!" });
                    };

                    if (!_.has(req.body, "card_sending_date") || (_.has(req.body, "card_sending_date") && (_.isUndefined(req.body.card_sending_date) || _.isNull(req.body.card_sending_date) || _.isEmpty(req.body.card_sending_date)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Card Sending Date is required!" });
                    };

                    if (!_.has(req.body, "recipient_ids") && !_.isArray(req.body.recipient_ids)) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Recipient Ids are required!" });
                    }

                    if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Id is required!" });
                    };

                    let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

                    req.body.user_id = req.user ? mongoose.Types.ObjectId(user._id) : null;
                    req.body.card_envelope_id = req.body.card_envelope_id ? mongoose.Types.ObjectId(req.body.card_envelope_id) : null;
                    req.body.multiple_card_envelope_id = req.body.multiple_card_envelope_id ? mongoose.Types.ObjectId(req.body.multiple_card_envelope_id) : null;
                    req.body.sender_name = req.body.sender_name ? req.body.sender_name.trim() : '';
                    req.body.card_sending_date = req.body.card_sending_date ? req.body.card_sending_date : null;
                    req.body.recipient_ids = req.body.recipient_ids ? req.body.recipient_ids : [];
                    req.body.sending_type = "single";

                    let saveBooking = await cardBookingRepo.save(req.body);
                    if (saveBooking && saveBooking._id) {
                        let cardType = 'single';

                        let currentDate = new Date();
                        let sendingDate = new Date(saveBooking.card_sending_date);

                        sendEmailToHost(cardType, req.body.card_envelope_id, req.body.multiple_card_envelope_id);

                        if (sendingDate.toDateString() === currentDate.toDateString()) {
                            sendEmailToRecipients(req, res, cardType, saveBooking.recipient_ids, req.body.card_envelope_id, req.body.multiple_card_envelope_id, saveBooking.multiple_details_link,req.body.card_event_name,req.body.subcategory_id);

                            sendSMSToRecipients(req, res, cardType, saveBooking.recipient_ids, req.body.card_envelope_id, req.body.multiple_card_envelope_id, saveBooking.multiple_details_link);
                        }

                        return requestHandler.sendSuccess(res, "Your card has been delivered successfully.")(saveBooking);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Unable to deliver your card at this moment! Please try again later" });
                    }
                } else {
                    if (!_.has(req.body, "sender_name") || (_.has(req.body, "sender_name") && (_.isUndefined(req.body.sender_name) || _.isNull(req.body.sender_name) || _.isEmpty(req.body.sender_name)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Sender Name is required!" });
                    };

                    if (!_.has(req.body, "card_sending_date") || (_.has(req.body, "card_sending_date") && (_.isUndefined(req.body.card_sending_date) || _.isNull(req.body.card_sending_date) || _.isEmpty(req.body.card_sending_date)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Card Sending Date is required!" });
                    };

                    if (!_.has(req.body, "recipient_ids") && !_.isArray(req.body.recipient_ids)) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Recipient Ids are required!" });
                    }

                    if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Id is required!" });
                    };

                    let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

                    req.body.user_id = req.user ? mongoose.Types.ObjectId(user._id) : null;
                    req.body.card_envelope_id = req.body.card_envelope_id ? mongoose.Types.ObjectId(req.body.card_envelope_id) : null;
                    req.body.multiple_card_envelope_id = req.body.multiple_card_envelope_id ? mongoose.Types.ObjectId(req.body.multiple_card_envelope_id) : null;
                    req.body.sender_name = req.body.sender_name ? req.body.sender_name.trim() : '';
                    req.body.card_sending_date = req.body.card_sending_date ? req.body.card_sending_date : null;
                    req.body.recipient_ids = req.body.recipient_ids ? req.body.recipient_ids : [];
                    req.body.sending_type = "single";

                    let saveBooking = await cardBookingRepo.save(req.body);
                    if (saveBooking && saveBooking._id) {
                        let cardType = 'single';

                        let currentDate = new Date();
                        let sendingDate = new Date(saveBooking.card_sending_date);

                        sendEmailToHost(cardType, req.body.card_envelope_id, req.body.multiple_card_envelope_id);
                        
                        if (sendingDate.toDateString() === currentDate.toDateString()) {
                            sendEmailToRecipients(req, res, cardType, saveBooking.recipient_ids, req.body.card_envelope_id, req.body.multiple_card_envelope_id, saveBooking.multiple_details_link,req.body.card_event_name,req.body.subcategory_id);
                        }

                        return requestHandler.sendSuccess(res, "Your card has been delivered successfully.")(saveBooking);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Unable to deliver your card at this moment! Please try again later" });
                    }
                }
            } else if (req.body.type === "Group") {
                if (req.body.variant === "Premium" && req.body.isCouponApplied == false) {
                    if (!_.has(req.body, "sender_name") || (_.has(req.body, "sender_name") && (_.isUndefined(req.body.sender_name) || _.isNull(req.body.sender_name) || _.isEmpty(req.body.sender_name)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Sender Name is required!" });
                    };

                    if (!_.has(req.body, "card_sending_date") || (_.has(req.body, "card_sending_date") && (_.isUndefined(req.body.card_sending_date) || _.isNull(req.body.card_sending_date) || _.isEmpty(req.body.card_sending_date)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Card Sending Date is required!" });
                    };

                    if (!_.has(req.body, "recipient_ids") && !_.isArray(req.body.recipient_ids)) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Recipient Ids are required!" });
                    }

                    if (!_.has(req.body, "multiple_card_envelope_id") || (_.has(req.body, "multiple_card_envelope_id") && (_.isUndefined(req.body.multiple_card_envelope_id) || _.isNull(req.body.multiple_card_envelope_id) || _.isEmpty(req.body.multiple_card_envelope_id)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Multiple Card Envelope Id is required!" });
                    };

                    if (!_.has(req.body, "payment_method") || (_.has(req.body, "payment_method") && (_.isUndefined(req.body.payment_method) || _.isNull(req.body.payment_method) || _.isEmpty(req.body.payment_method)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Payment method Id is required!" });
                    };

                    if (!_.has(req.body, "amount")) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Amount is required!" });
                    };

                    let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

                    req.body.user_id = req.user ? mongoose.Types.ObjectId(user._id) : null;
                    req.body.card_envelope_id = req.body.card_envelope_id ? mongoose.Types.ObjectId(req.body.card_envelope_id) : null;
                    req.body.multiple_card_envelope_id = req.body.multiple_card_envelope_id ? mongoose.Types.ObjectId(req.body.multiple_card_envelope_id) : null;
                    req.body.sender_name = req.body.sender_name ? req.body.sender_name.trim() : '';
                    req.body.card_sending_date = req.body.card_sending_date ? req.body.card_sending_date : null;
                    req.body.recipient_ids = req.body.recipient_ids ? req.body.recipient_ids : [];
                    req.body.amount = req.body.amount ? parseInt(req.body.amount) : 0;
                    req.body.sending_type = "multiple";
                    req.body.multiple_details_link = req.body.multiple_details_link ? req.body.multiple_details_link.trim() : '';

                    // const paymentMethod = await stripeHelper.createPaymentMethod(req.body.card_number, req.body.card_expiry_month, req.body.card_expiry_year, req.body.cvv);
                    // req.body.payment_method = paymentMethod.id;

                    req.body.payment_method = req.body.payment_method;

                    const payment = await stripeHelper.createPaymentIntent(req.body.amount, user.stripeCustomerId, req.body.payment_method);
                    req.body.payment_intent = payment.id;

                    if ((!(_.isNull(req.body.payment_method) || _.isEmpty(req.body.payment_method)) && !(_.isNull(payment) || _.isEmpty(payment)))) {
                        if (payment.status == 'succeeded') {

                            req.body.status = 'Paid';

                            let saveBooking = await cardBookingRepo.save(req.body);

                            if (!_.isEmpty(saveBooking) && saveBooking._id) {

                                const transObj = {
                                    'user_id': req.body.user_id,
                                    'card_booking_id': saveBooking._id,
                                    'amount': parseInt(req.body.amount),
                                    'stripe_charge_id': payment.latest_charge,
                                    'transaction_type': 'Card Booking',
                                    'status': 'Successful'
                                };


                                await paymentRepo.save(transObj);

                                let cardType = 'multiple';

                                let currentDate = new Date();
                                let sendingDate = new Date(saveBooking.card_sending_date);

                                sendPaymentEmailToHost(cardType, req.body.card_envelope_id, req.body.multiple_card_envelope_id);

                                sendEmailToHost(cardType, req.body.card_envelope_id, req.body.multiple_card_envelope_id);

                                if (sendingDate.toDateString() === currentDate.toDateString()) {
                                    sendEmailToRecipients(req, res, cardType, saveBooking.recipient_ids, req.body.card_envelope_id, req.body.multiple_card_envelope_id, saveBooking.multiple_details_link,req.body.card_event_name,req.body.subcategory_id);

                                    sendSMSToRecipients(req, res, cardType, saveBooking.recipient_ids, req.body.card_envelope_id, req.body.multiple_card_envelope_id, saveBooking.multiple_details_link);
                                }

                                return requestHandler.sendSuccess(res, "Payment processed successfully.")(saveBooking);
                            } else {
                                return requestHandler.sendError(req, res, { status: 400, message: "Unable to process your booking at this moment! Please try again later" });
                            }
                        } else if (payment.status == 'failed') {
                            req.body.status = 'Failed';

                            let saveBooking = await cardBookingRepo.save(req.body);

                            if (!_.isEmpty(saveBooking) && saveBooking._id) {

                                const transObj = {
                                    'user_id': req.body.user_id,
                                    'card_booking_id': saveBooking._id,
                                    'amount': parseInt(req.body.amount),
                                    'stripe_charge_id': payment.latest_charge,
                                    'transaction_type': 'Card Booking',
                                    'status': 'Failed'
                                };

                                await paymentRepo.save(transObj);

                                return requestHandler.sendSuccess(res, "Oops!! Payment has been failed.")(saveBooking);
                            } else {
                                return requestHandler.sendError(req, res, { status: 400, message: "Unable to process your booking at this moment! Please try again later" });
                            }
                        } else {
                            return requestHandler.sendError(req, res, { status: 400, message: `Payment status from Stripe is :- ${payment.status}. Handle this status properly` });
                        }
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Somthing went wrong! Unable to process the payment" });
                    }
                } else if (req.body.variant === "Premium" && req.body.isCouponApplied == true) {
                    if (!_.has(req.body, "sender_name") || (_.has(req.body, "sender_name") && (_.isUndefined(req.body.sender_name) || _.isNull(req.body.sender_name) || _.isEmpty(req.body.sender_name)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Sender Name is required!" });
                    };

                    if (!_.has(req.body, "card_sending_date") || (_.has(req.body, "card_sending_date") && (_.isUndefined(req.body.card_sending_date) || _.isNull(req.body.card_sending_date) || _.isEmpty(req.body.card_sending_date)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Card Sending Date is required!" });
                    };

                    if (!_.has(req.body, "recipient_ids") && !_.isArray(req.body.recipient_ids)) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Recipient Ids are required!" });
                    }

                    if (!_.has(req.body, "multiple_card_envelope_id") || (_.has(req.body, "multiple_card_envelope_id") && (_.isUndefined(req.body.multiple_card_envelope_id) || _.isNull(req.body.multiple_card_envelope_id) || _.isEmpty(req.body.multiple_card_envelope_id)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Multiple Card Envelope Id is required!" });
                    };

                    let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

                    req.body.user_id = req.user ? mongoose.Types.ObjectId(user._id) : null;
                    req.body.card_envelope_id = req.body.card_envelope_id ? mongoose.Types.ObjectId(req.body.card_envelope_id) : null;
                    req.body.multiple_card_envelope_id = req.body.multiple_card_envelope_id ? mongoose.Types.ObjectId(req.body.multiple_card_envelope_id) : null;
                    req.body.sender_name = req.body.sender_name ? req.body.sender_name.trim() : '';
                    req.body.card_sending_date = req.body.card_sending_date ? req.body.card_sending_date : null;
                    req.body.recipient_ids = req.body.recipient_ids ? req.body.recipient_ids : [];
                    req.body.sending_type = "multiple";
                    req.body.multiple_details_link = req.body.multiple_details_link ? req.body.multiple_details_link.trim() : '';

                    let saveBooking = await cardBookingRepo.save(req.body);
                    if (saveBooking && saveBooking._id) {
                        let cardType = 'multiple';

                        let currentDate = new Date();
                        let sendingDate = new Date(saveBooking.card_sending_date);

                        sendEmailToHost(cardType, req.body.card_envelope_id, req.body.multiple_card_envelope_id);

                        if (sendingDate.toDateString() === currentDate.toDateString()) {
                            sendEmailToRecipients(req, res, cardType, saveBooking.recipient_ids, req.body.card_envelope_id, req.body.multiple_card_envelope_id, saveBooking.multiple_details_link,req.body.card_event_name,req.body.subcategory_id);

                            sendSMSToRecipients(req, res, cardType, saveBooking.recipient_ids, req.body.card_envelope_id, req.body.multiple_card_envelope_id, saveBooking.multiple_details_link);
                        }

                        return requestHandler.sendSuccess(res, "Your card has been delivered successfully.")(saveBooking);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Unable to deliver your card at this moment! Please try again later" });
                    }
                } else {
                    if (!_.has(req.body, "sender_name") || (_.has(req.body, "sender_name") && (_.isUndefined(req.body.sender_name) || _.isNull(req.body.sender_name) || _.isEmpty(req.body.sender_name)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Sender Name is required!" });
                    };

                    if (!_.has(req.body, "card_sending_date") || (_.has(req.body, "card_sending_date") && (_.isUndefined(req.body.card_sending_date) || _.isNull(req.body.card_sending_date) || _.isEmpty(req.body.card_sending_date)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Card Sending Date is required!" });
                    };

                    if (!_.has(req.body, "recipient_ids") && !_.isArray(req.body.recipient_ids)) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Recipient Ids are required!" });
                    }

                    if (!_.has(req.body, "multiple_card_envelope_id") || (_.has(req.body, "multiple_card_envelope_id") && (_.isUndefined(req.body.multiple_card_envelope_id) || _.isNull(req.body.multiple_card_envelope_id) || _.isEmpty(req.body.multiple_card_envelope_id)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Multiple Card Envelope Id is required!" });
                    };

                    let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

                    req.body.user_id = req.user ? mongoose.Types.ObjectId(user._id) : null;
                    req.body.card_envelope_id = req.body.card_envelope_id ? mongoose.Types.ObjectId(req.body.card_envelope_id) : null;
                    req.body.multiple_card_envelope_id = req.body.multiple_card_envelope_id ? mongoose.Types.ObjectId(req.body.multiple_card_envelope_id) : null;
                    req.body.sender_name = req.body.sender_name ? req.body.sender_name.trim() : '';
                    req.body.card_sending_date = req.body.card_sending_date ? req.body.card_sending_date : null;
                    req.body.recipient_ids = req.body.recipient_ids ? req.body.recipient_ids : [];
                    req.body.sending_type = "multiple";
                    req.body.multiple_details_link = req.body.multiple_details_link ? req.body.multiple_details_link.trim() : '';

                    let saveBooking = await cardBookingRepo.save(req.body);
                    if (saveBooking && saveBooking._id) {
                        let cardType = 'multiple';

                        let currentDate = new Date();
                        let sendingDate = new Date(saveBooking.card_sending_date);

                        sendEmailToHost(cardType, req.body.card_envelope_id, req.body.multiple_card_envelope_id);

                        if (sendingDate.toDateString() === currentDate.toDateString()) {
                            sendEmailToRecipients(req, res, cardType, saveBooking.recipient_ids, req.body.card_envelope_id, req.body.multiple_card_envelope_id, saveBooking.multiple_details_linkreq.body.card_event_name,req.body.subcategory_id);
                        }

                        return requestHandler.sendSuccess(res, "Your card has been delivered successfully.")(saveBooking);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Unable to deliver your card at this moment! Please try again later" });
                    }
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Please enter a proper type!" });
            }
        } catch (error) {
            console.log("error --->", error.message);

            return requestHandler.sendError(req, res, error);
        }
    };




    async listOfCardBookings(req, res) {
        try {
            if (!req.query.page) {
                req.query.page = 1;
            }

            if (!req.query.perpage) {
                req.query.perpage = 10;
            }

            if (req.query.type == "Active") {

                let cardBookings = await cardBookingRepo.getActiveCardBookings(req);
                if (!_.isEmpty(cardBookings)) {
                    return requestHandler.sendSuccess(res, "Active bookings list fetched successfully.")(cardBookings);
                } else {
                    return requestHandler.sendSuccess(res, "No Active bookings available.")(cardBookings);
                }
            } else if (req.query.type == "Closed") {

                let cardBookings = await cardBookingRepo.getClosedCardBookings(req);
                if (!_.isEmpty(cardBookings)) {
                    return requestHandler.sendSuccess(res, "Closed bookings list fetched successfully.")(cardBookings);
                } else {
                    return requestHandler.sendSuccess(res, "No Closed bookings available.")(cardBookings);
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Please enter a proper type!" });
            }
        } catch (error) {
            console.log("error -->", error);
            return requestHandler.sendError(req, res, error);
        }
    };



    // async listOfCardBookings(req, res) {
    //     try {
    //         if (!req.query.page) {
    //             req.query.page = 1;
    //         }

    //         if (!req.query.perpage) {
    //             req.query.perpage = 10;
    //         }

    //         if (req.query.type == "Active") {

    //             let cardBookings = await cardBookingRepo.getActiveCardBookings(req);
    //             if (!_.isEmpty(cardBookings)) {
    //                 return requestHandler.sendSuccess(res, "Active bookings list fetched successfully.")(cardBookings);
    //             } else {
    //                 return requestHandler.sendSuccess(res, "No Active bookings available.")(cardBookings);
    //             }
    //         } else if (req.query.type == "Closed") {

    //             let cardBookings = await cardBookingRepo.getClosedCardBookings(req);
    //             if (!_.isEmpty(cardBookings)) {
    //                 return requestHandler.sendSuccess(res, "Closed bookings list fetched successfully.")(cardBookings);
    //             } else {
    //                 return requestHandler.sendSuccess(res, "No Closed bookings available.")(cardBookings);
    //             }
    //         } else {
    //             return requestHandler.sendError(req, res, { status: 400, message: "Please enter a proper type!" });
    //         }
    //     } catch (error) {
    //         return requestHandler.sendError(req, res, error);
    //     }
    // };




    async listOfMultipleCardBookings(req, res) {
        try {
            if (!req.query.page) {
                req.query.page = 1;
            }

            if (!req.query.perpage) {
                req.query.perpage = 10;
            }

            if (req.query.type == "Active") {

                let cardBookings = await cardBookingRepo.getMultipleActiveCardBookings(req);
                if (!_.isEmpty(cardBookings)) {
                    return requestHandler.sendSuccess(res, "Active bookings list fetched successfully.")(cardBookings);
                } else {
                    return requestHandler.sendSuccess(res, "No Active bookings available.")(cardBookings);
                }
            } else if (req.query.type == "Closed") {

                let cardBookings = await cardBookingRepo.getMultipleClosedCardBookings(req);
                if (!_.isEmpty(cardBookings)) {
                    return requestHandler.sendSuccess(res, "Closed bookings list fetched successfully.")(cardBookings);
                } else {
                    return requestHandler.sendSuccess(res, "No Closed bookings available.")(cardBookings);
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Please enter a proper type!" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };




    async listOfCardBookingsHistory(req, res) {
        try {
            if (!req.query.page) {
                req.query.page = 1;
            }

            if (!req.query.perpage) {
                req.query.perpage = 10;
            }

            let cardBookings = await cardBookingRepo.getUserBookings(req);
            if (!_.isEmpty(cardBookings)) {
                return requestHandler.sendSuccess(res, "Your bookings list fetched successfully.")(cardBookings);
            } else {
                return requestHandler.sendSuccess(res, "No bookings available.")(cardBookings);
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };


};

module.exports = new CardBookingController();




async function sendEmailToRecipients(req, res, cardType, recipientsArr, cardEnvelopeId, multipleCardEnvelopeId, multipleDetailsLink,eventName,subcategoryId) {
    try {
            console.log(eventName,subcategoryId,"eventname");
            let subcategory = await subcategoryRepo.getById(mongoose.Types.ObjectId(subcategoryId));
                        console.log(subcategory,subcategoryId,"sub category");

        let allRecipeints = await recipientRepo.getAllByField({ '_id': { $in: recipientsArr }, 'isCoHost': false, 'isRemovedFromEvent': false, 'isDeleted': false });
        let allCoHosts = await recipientRepo.getAllByField({ '_id': { $in: recipientsArr }, 'isCoHost': true, 'isRemovedFromEvent': false, 'isDeleted': false });

        let hostUser;
        let cardEnvelope;
        if (cardType === 'single') {
            cardEnvelope = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeId));
            hostUser = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelope.user_id));
        } else {
            cardEnvelope = await multipleCardEnvelopeRepo.getById(mongoose.Types.ObjectId(multipleCardEnvelopeId));
            hostUser = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelope.host_id));
        }

        let template = await templateRepo.getById(mongoose.Types.ObjectId(cardEnvelope.template_id));
        let setting_data = await settingsRepo.getByField({ 'isDeleted': false });
        let emailData;

        if (allCoHosts && allCoHosts.length > 0) {

            for (let a = 0; a < allCoHosts.length; a++) {

                if (template.type === "Invitation") {
                    emailData = {
                        name: allCoHosts[a].name.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                        url: process.env.WEB_FRONTEND_URL + 'card/invitation/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allCoHosts[a]._id + '-recipientEmail=' + allCoHosts[a].email,
                        file_type: template.upload_type,
                        file_url: process.env.PRODUCTION_SERVER_BASE_URL + 'uploads/settings/1746441943849_1.png',
                        event_name:eventName,
                        host_name: hostUser.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase())
                    };

                    let sendMail = await mailHelper.sendMail(
                        `${hostUser.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase())} <${process.env.FROM_EMAIL}>`,
                        allCoHosts[a].email.trim(),
                       `${allRecipeints[a].name.trim()}, you’re invited to ${eventName} `,
                        "customized-invitation-cohost-card",
                        emailData
                    );
                }
            }
        }

        if (allRecipeints && allRecipeints.length > 0) {

            for (let a = 0; a < allRecipeints.length; a++) {

                if (template.type === "Greeting") {

                    if (cardType === 'single') {
                        emailData = {
                            name: allRecipeints[a].name.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                            url: process.env.WEB_FRONTEND_URL + 'card/greeting/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allRecipeints[a]._id,
                            file_type: template.upload_type,
                            file_url: process.env.PRODUCTION_SERVER_BASE_URL + 'uploads/settings/1746441943849_1.png',
                            host_name: hostUser.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase())              
                        };
                    } else {
                        emailData = {
                            name: allRecipeints[a].name.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                            url: multipleDetailsLink,
                            file_type: template.upload_type,
                            file_url: process.env.PRODUCTION_SERVER_BASE_URL + 'uploads/settings/1746441943849_1.png',
                            host_name: hostUser.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase())              
                        };
                    }

                    let sendMail = await mailHelper.sendMail(
                        `${hostUser.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase())} <${process.env.FROM_EMAIL}>`,
                        allRecipeints[a].email.trim(),
                        `${hostUser.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase())} sent you a Greeting Card!`,
                        "customized-greeting-card",
                        emailData
                    );
                } else {
                    emailData = {
                        name: allRecipeints[a].name.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                        url: process.env.WEB_FRONTEND_URL + 'card/invitation/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allRecipeints[a]._id + '-recipientEmail=' + allRecipeints[a].email,
                        file_type: template.upload_type,
                        file_url: process.env.PRODUCTION_SERVER_BASE_URL + 'uploads/settings/1746441943849_1.png',
                        event_name:eventName,
                        host_name: hostUser.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase())              
                      };

                    let sendMail = await mailHelper.sendMail(
                        `${hostUser.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase())} <${process.env.FROM_EMAIL}>`,
                        allRecipeints[a].email.trim(),
                       `${allRecipeints[a].name.trim()}, you’re invited to ${eventName} `,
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


async function sendSMSToRecipients(req, res, cardType, recipientsArr, cardEnvelopeId, multipleCardEnvelopeId, multipleDetailsLink) {
    try {
        let allRecipeints = await recipientRepo.getAllByField({ '_id': { $in: recipientsArr }, 'isCoHost': false, 'isRemovedFromEvent': false, 'isDeleted': false });
        let allCoHosts = await recipientRepo.getAllByField({ '_id': { $in: recipientsArr }, 'isCoHost': true, 'isRemovedFromEvent': false, 'isDeleted': false });

        let cardEnvelope;
        let hostUser;
        if (cardType === 'single') {
            cardEnvelope = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeId));
            hostUser = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelope.user_id));
        } else {
            cardEnvelope = await multipleCardEnvelopeRepo.getById(mongoose.Types.ObjectId(multipleCardEnvelopeId));
            hostUser = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelope.host_id));
        }

        let template = await templateRepo.getById(mongoose.Types.ObjectId(cardEnvelope.template_id));
        let url;

        if (allCoHosts && allCoHosts.length > 0) {
            for (let a = 0; a < allCoHosts.length; a++) {
                if (template.type === "Invitation") {

                    url = process.env.WEB_FRONTEND_URL + 'card/invitation/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allCoHosts[a]._id + '-recipientEmail=' + allCoHosts[a].email;

                    let to_number = allCoHosts[a].number;
                    let sms_message = `Great news! ${hostUser.fullName} has invited you to co-host an upcoming event. View details and confirm your participation here: ${url}`;

                    if (allCoHosts[a].number && allCoHosts[a].number !== "") {
                        await twilioHelper.sendSMS(to_number, sms_message);
                    }
                }
            }
        }

        if (allRecipeints && allRecipeints.length > 0) {

            for (let a = 0; a < allRecipeints.length; a++) {

                if (template.type === "Greeting") {

                    if (cardType === 'single') {
                        url = process.env.WEB_FRONTEND_URL + 'card/greeting/' + randomstring.generate(10) + cardEnvelopeId + randomstring.generate(10) + '-recipientId=' + allRecipeints[a]._id

                        let to_number = allRecipeints[a].number;
                        let sms_message = `We are excited to inform you that ${hostUser.fullName} has sent you a personalized greeting card. You can view it by clicking here :- ${url}`;

                        if (allRecipeints[a].number && allRecipeints[a].number !== "") {
                            await twilioHelper.sendSMS(to_number, sms_message);
                        }
                    } else {
                        url = multipleDetailsLink

                        let to_number = allRecipeints[a].number;
                        let sms_message = `We are excited to inform you that ${hostUser.fullName} along with a group has sent you a customized greeting card. You can view it by clicking here :- ${url}`;

                        if (allRecipeints[a].number && allRecipeints[a].number !== "") {
                            await twilioHelper.sendSMS(to_number, sms_message);
                        }
                    }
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


async function sendEmailToHost(cardType, cardEnvelopeId, multipleCardEnvelopeId) {
    try {
        let hostUser;
        let cardEnvelope;
        let cardEnvelopeEvent;
        if (cardType === 'single') {
            cardEnvelope = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeId));
            hostUser = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelope.user_id));
            cardEnvelopeEvent = await cardEnvelopeEventRepo.getByField({ 'card_envelope_id': mongoose.Types.ObjectId(cardEnvelope._id), 'isCancelled': false, 'isDeleted': false });
        } else {
            cardEnvelope = await multipleCardEnvelopeRepo.getById(mongoose.Types.ObjectId(multipleCardEnvelopeId));
            hostUser = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelope.host_id));
        }

        let template = await templateRepo.getById(mongoose.Types.ObjectId(cardEnvelope.template_id));
        let emailData;
        if (template.type === "Greeting") {
            emailData = {
                name: hostUser.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                template_name: template.title,
                url: url_greeting_card
            };

            await mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, hostUser.email.trim(), `Greeting Card Booked using ${template.title} template`, "greeting-card-sent-noti-host", emailData);
        } else {
            emailData = {
                name: hostUser.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                template_name: template.title,
                event_name: cardEnvelopeEvent.event_name,
                event_date: moment(cardEnvelopeEvent.event_date).format('MMMM Do YYYY, dddd'),
                event_time: moment(cardEnvelopeEvent.event_time, 'HH').format('hh:mm A'),
                event_location: cardEnvelopeEvent.event_location
            };

            await mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, hostUser.email.trim(), `Invitation Card Booked for ${cardEnvelopeEvent.event_name}`, "invitation-card-sent-noti-host", emailData);
        }
    } catch (e) {
        console.log("Err in sending email to host -->", e);
        
        return e;
    }
}


async function sendPaymentEmailToHost(cardType, cardEnvelopeId, multipleCardEnvelopeId) {
    try {
        let hostUser;
        let cardEnvelope;
        let cardEnvelopeEvent;
        if (cardType === 'single') {
            cardEnvelope = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeId));
            hostUser = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelope.user_id));
            cardEnvelopeEvent = await cardEnvelopeEventRepo.getByField({ 'card_envelope_id': mongoose.Types.ObjectId(cardEnvelope._id), 'isCancelled': false, 'isDeleted': false });
        } else {
            cardEnvelope = await multipleCardEnvelopeRepo.getById(mongoose.Types.ObjectId(multipleCardEnvelopeId));
            hostUser = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelope.host_id));
        }

        let template = await templateRepo.getById(mongoose.Types.ObjectId(cardEnvelope.template_id));
        let emailData;
        if (template.type === "Greeting") {
            emailData = {
                name: hostUser.fullName,
                template_name: template.title,
                purchase_date: moment(cardEnvelope.createdAt).format('MMMM Do YYYY, dddd')
            };

            await mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, hostUser.email.trim(), `Payment Confirmation`, "payment-confirmation", emailData);
        } else {
            emailData = {
                name: hostUser.fullName,
                template_name: template.title,
                purchase_date: moment(cardEnvelope.createdAt).format('MMMM Do YYYY, dddd')
            };

            await mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, hostUser.email.trim(), `Payment Confirmation`, "payment-confirmation", emailData);
        }
    } catch (e) {
        console.log("Err in sending payment email to host -->", e);
        return e;
    }
}




// '0 0 * * *'    12 AM midnight
// '* * * * * *'    5 secs

// Schedule to run every day at midnight 
cron.schedule('0 0 * * *', async () => {
    console.log('Running future date cron ...');

    try {
        await cronHelper.sendCardOnDesiredDate();
    } catch (error) {
        console.error('Error in sendCardOnDesiredDate :-', error);
    }

    try {
        await cronHelper.sendInvitationReminder();
    } catch (error) {
        console.error('Error in sendInvitationReminder :-', error);
    }
});