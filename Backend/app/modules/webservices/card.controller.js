
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const roleRepo = require("role/repositories/role.repository");
const userRepo = require("user/repositories/user.repository");
const cardtemplateRepo = require("../card_template_management/repositories/card_template_management.repository");
const uploadYourOwnRepo = require("upload_your_own/repositories/upload_your_own.repository");
const categoryRepo = require('../category/repositories/category.repository');
const subcategoryRepo = require('../sub_category/repositories/sub_category.repository');
const envelopeRepo = require('../envelope/repositories/envelope.repository');
const cardDesignRepo = require('card/repositories/card_design.repository');
const cardEnvelopeRepo = require('card/repositories/card_envelope.repository');
const multipleCardEnvelopeRepo = require('card/repositories/multiple_card_envelope.repository');
const envelopeStickerRepo = require('card/repositories/envelope_sticker.repository');
const cardBackgroundRepo = require('card/repositories/card_background.repository');
const cardEnvelopeEventRepo = require('card/repositories/card_envelope_event.repository');
const cardEnvelopeQuestionRepo = require('card/repositories/card_envelope_question.repository');
const cardBookingRepo = require("card_booking/repositories/card_booking.repository");
const attendingUsersRepo = require('../attending_user/repositories/attending_user.repository');
let eventQuestionResponseRepo = require('../event_question_response/repositories/event_question_response.repository');
const chatRoomRepo = require("chat/repositories/chat_room.repository");
const recipientRepo = require("recipient/repositories/recipient.repository");
const { updateById } = require('../role/repositories/role.repository');
const emailHelper = require("../../helper/mailer");
const moment = require('moment-timezone');




class CardController {
    constructor() { }


    async addCardDesign(req, res) {
        try {
            if (!_.has(req.body, "template_id") || (_.has(req.body, "template_id") && (_.isUndefined(req.body.template_id) || _.isNull(req.body.template_id) || _.isEmpty(req.body.template_id)))) {
                return requestHandler.sendError(req, res, { status: 404, message: "Template Id is required!" });
            };

            if (!_.has(req.body, "message") || (_.has(req.body, "message") && (_.isUndefined(req.body.message) || _.isNull(req.body.message) || _.isEmpty(req.body.message)))) {
                return requestHandler.sendError(req, res, { status: 404, message: "Message is required!" });
            };

            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

            req.body.user_id = user._id;
            req.body.template_id = req.body.template_id ? mongoose.Types.ObjectId(req.body.template_id) : null;
            req.body.message = req.body.message ? req.body.message.trim() : '';

            let saveDesign = await cardDesignRepo.save(req.body);

            if (saveDesign && saveDesign._id) {
                return requestHandler.sendSuccess(res, "Card design added successfully")(saveDesign);
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to add card design at this moment!" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    async addCardEnvelope(req, res) {
        try {
            if (_.has(req.body, "card_envelope_id") && req.body.card_envelope_id !== null && req.body.card_envelope_id !== '') {

                let cardEnvelopeExists = await cardEnvelopeRepo.getByField({ '_id': mongoose.Types.ObjectId(req.body.card_envelope_id), 'isDeleted': false });
                if (cardEnvelopeExists && cardEnvelopeExists._id) {
                    let updateData = await cardEnvelopeRepo.updateById(req.body, cardEnvelopeExists._id);
                    if (updateData) {
                        return requestHandler.sendSuccess(res, "Card envelope updated successfully")(updateData);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Sorry! Unable to update card envelope details at this moment." });
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Provide correct card envelope Id!" });
                }
            } else {
                if (req.body.wanna_add == "Normal") {
                    if (!_.has(req.body, "template_id") || (_.has(req.body, "template_id") && (_.isUndefined(req.body.template_id) || _.isNull(req.body.template_id) || _.isEmpty(req.body.template_id)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Template Id is required!" });
                    };

                    if (!_.has(req.body, "envelope_id") || (_.has(req.body, "envelope_id") && (_.isUndefined(req.body.envelope_id) || _.isNull(req.body.envelope_id) || _.isEmpty(req.body.envelope_id)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Envelope Id is required!" });
                    };

                    let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

                    req.body.user_id = user._id;
                    req.body.template_id = req.body.template_id ? mongoose.Types.ObjectId(req.body.template_id) : null;
                    req.body.envelope_id = req.body.envelope_id ? mongoose.Types.ObjectId(req.body.envelope_id) : null;
                    req.body.color = req.body.color ? req.body.color.trim() : '';
                    req.body.seal_id = req.body.seal_id ? mongoose.Types.ObjectId(req.body.seal_id) : null;
                    req.body.stamp_id = req.body.stamp_id ? mongoose.Types.ObjectId(req.body.stamp_id) : null;
                    req.body.envelope_liner_id = req.body.envelope_liner_id ? mongoose.Types.ObjectId(req.body.envelope_liner_id) : null;

                    let saveEnvelopeDesign = await cardEnvelopeRepo.save(req.body);

                    if (saveEnvelopeDesign && saveEnvelopeDesign._id) {

                        let templateData = await cardtemplateRepo.getById(req.body.template_id);

                        if (templateData.type === "Invitation") {
                            const questions = [
                                { 'question': templateData.question_1, 'options': [] },
                                { 'question': templateData.question_2, 'options': templateData.options_2 }
                            ];

                            for (const { question, options } of questions) {
                                const resultObj = {
                                    'user_id': user._id,
                                    'card_envelope_id': saveEnvelopeDesign._id,
                                    'question': question,
                                    'options': options,
                                    'isEnabled': true,
                                    'added_by': "Admin"
                                };

                                await cardEnvelopeQuestionRepo.save(resultObj);
                            }
                        }

                        return requestHandler.sendSuccess(res, "Card envelope added successfully")(saveEnvelopeDesign);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to add card envelope at this moment!" });
                    }
                } else if (req.body.wanna_add == "Upload Your Own") {

                    if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Id is required!" });
                    };

                    let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

                    let cardEnvelopeExists = await cardEnvelopeRepo.getByField({ '_id': mongoose.Types.ObjectId(req.body.card_envelope_id), 'isDeleted': false });
                    if (cardEnvelopeExists && cardEnvelopeExists._id) {
                        let updateData = await cardEnvelopeRepo.updateById(req.body, cardEnvelopeExists._id);
                        if (updateData) {

                            let editor_obj = {
                                'multiple_card_envelope_id': cardEnvelopeExists._id,
                                'editor_id': user._id
                            }

                            await cardEditorRepo.save(editor_obj)

                            let templateData = await cardtemplateRepo.getById(req.body.template_id);

                            if (templateData.type === "Invitation") {
                                const questions = [
                                    { 'question': templateData.question_1, 'options': [] },
                                    { 'question': templateData.question_2, 'options': templateData.options_2 }
                                ];

                                for (const { question, options } of questions) {
                                    const resultObj = {
                                        'user_id': user._id,
                                        'card_envelope_id': saveEnvelopeDesign._id,
                                        'question': question,
                                        'options': options,
                                        'isEnabled': true,
                                        'added_by': "Admin"
                                    };

                                    await cardEnvelopeQuestionRepo.save(resultObj);
                                }
                            }
                            return requestHandler.sendSuccess(res, "Uploaded Own Card envelope added successfully")(updateData);
                        } else {
                            return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to add uploaded own card envelope at this moment!" });
                        }
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Provide correct card envelope Id!" });
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Please enter proper wanna add!" });
                }
            }
        } catch (error) {
            console.log("error -->", error);

            return requestHandler.sendError(req, res, error);
        }
    };




    async cardEnvelopeDetails(req, res) {
        try {
            if (req.body.type == "receiver") {
                if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                    return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Id is required!" });
                };

                if (req.body.recipient_id) {
                    if (!_.has(req.body, "recipient_id") || (_.has(req.body, "recipient_id") && (_.isUndefined(req.body.recipient_id) || _.isNull(req.body.recipient_id) || _.isEmpty(req.body.recipient_id)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Recipient Id is required!" });
                    };

                    let cardEnvelope = await cardEnvelopeRepo.getCardEnvelopeDetailsForReceiverEndByRecipientId(req, mongoose.Types.ObjectId(req.body.card_envelope_id), mongoose.Types.ObjectId(req.body.recipient_id));
                    if (!_.isEmpty(cardEnvelope)) {
                        return requestHandler.sendSuccess(res, "Card envelope details fetched successfully.")(cardEnvelope[0]);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "No card envelope found! Please provide a correct Id." });
                    }
                } else {
                    if (!_.has(req.body, "user_id") || (_.has(req.body, "user_id") && (_.isUndefined(req.body.user_id) || _.isNull(req.body.user_id) || _.isEmpty(req.body.user_id)))) {
                        return requestHandler.sendError(req, res, { status: 400, message: "User Id is required!" });
                    };

                    let cardEnvelope = await cardEnvelopeRepo.getCardEnvelopeDetailsForReceiverEndByUserId(req, mongoose.Types.ObjectId(req.body.card_envelope_id), mongoose.Types.ObjectId(req.body.user_id));
                    if (!_.isEmpty(cardEnvelope)) {
                        return requestHandler.sendSuccess(res, "Card envelope details fetched successfully.")(cardEnvelope[0]);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "No card envelope found! Please provide a correct Id." });
                    }
                }
            } else if (req.body.type == "sender") {
                if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                    return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Id is required!" });
                };

                let cardEnvelope = await cardEnvelopeRepo.getCardEnvelopeDetailsForSenderEnd(req, mongoose.Types.ObjectId(req.body.card_envelope_id));
                if (!_.isEmpty(cardEnvelope)) {
                    return requestHandler.sendSuccess(res, "Card envelope details fetched successfully.")(cardEnvelope[0]);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "No card envelope found! Please provide a correct Id." });
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Please enter a proper type!" });
            }
        } catch (error) {
            console.log("error -->", error);
            return requestHandler.sendError(req, res, error);
        }
    };




    async deleteCardEnvelope(req, res) {
        try {
            if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                return requestHandler.sendError(req, res, { status: 404, message: "Card Envelope Id is required!" });
            };
            let cardEnvelopeData = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_id));


            if (!_.isEmpty(cardEnvelopeData) && !_.isNull(cardEnvelopeData)) {
                let allEnvelopeStickers = await envelopeStickerRepo.getAllByField({ 'user_id': mongoose.Types.ObjectId(req.user._id), 'card_envelope_id': mongoose.Types.ObjectId(req.body.card_envelope_id), 'isDeleted': false });

                let allCardBackground = await cardBackgroundRepo.getByField({ 'user_id': mongoose.Types.ObjectId(req.user._id), 'card_envelope_id': cardEnvelopeData._id, 'isDeleted': false });

                let allEvent = await cardEnvelopeEventRepo.getByField({ 'user_id': mongoose.Types.ObjectId(req.user._id), 'card_envelope_id': cardEnvelopeData._id, 'isDeleted': false })

                if (!_.isEmpty(allEnvelopeStickers)) {
                    let rsltArr = allEnvelopeStickers.map(sticker => sticker._id);

                    await envelopeStickerRepo.deleteMany(rsltArr);
                }

                if (allCardBackground && allCardBackground._id) {
                    await cardBackgroundRepo.delete(mongoose.Types.ObjectId(allCardBackground._id));
                }

                if (allEvent && allEvent._id) {
                    await cardEnvelopeEventRepo.delete(mongoose.Types.ObjectId(allEvent._id));
                }

                await cardEnvelopeRepo.delete(mongoose.Types.ObjectId(cardEnvelopeData._id));

                return requestHandler.sendSuccess(res, "Card envelope has been deleted successfully")();
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Unable to find card envelope at this moment !" });
            }
        } catch (error) {
            console.log("error ---->", error);

            return requestHandler.sendError(req, res, error);
        }
    };





    async updateCardEnvelopeMessage(req, res) {
        try {
            if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Id is required!" });
            };

            if (!_.has(req.body, "global_message") || (_.has(req.body, "global_message") && (_.isUndefined(req.body.global_message) || _.isNull(req.body.global_message) || _.isEmpty(req.body.global_message)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Global Message is required!" });
            };

            if (!_.has(req.body, "global_text") || (_.has(req.body, "global_text") && (_.isUndefined(req.body.global_text) || _.isNull(req.body.global_text) || _.isEmpty(req.body.global_text)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Global Text is required!" });
            };

            let cardEnvelope = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_id));
            if (!_.isEmpty(cardEnvelope)) {
                let updateMessage = await cardEnvelopeRepo.updateById(req.body, cardEnvelope._id)

                if (updateMessage) {
                    return requestHandler.sendSuccess(res, "Global message saved successfully")(updateMessage);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to save global message at this moment!" });
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "No card envelope found! Please provide a correct Id." });
            }
        } catch (error) {
            console.log("error -->", error);
            return requestHandler.sendError(req, res, error);
        }
    };





    async addEnvelopeSticker(req, res) {
        try {
            if (!_.has(req.body, "template_id") || (_.has(req.body, "template_id") && (_.isUndefined(req.body.template_id) || _.isNull(req.body.template_id) || _.isEmpty(req.body.template_id)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Template Id is required!" });
            };

            if (!_.has(req.body, "envelope_id") || (_.has(req.body, "envelope_id") && (_.isUndefined(req.body.envelope_id) || _.isNull(req.body.envelope_id) || _.isEmpty(req.body.envelope_id)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Envelope Id is required!" });
            };

            if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Id is required!" });
            };


            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

            let templateData = await cardtemplateRepo.getById(mongoose.Types.ObjectId(req.body.template_id));
            let envelopeData = await envelopeRepo.getById(mongoose.Types.ObjectId(req.body.envelope_id));
            let cardEnvelopeData = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_id));

            let allEnvelopeStickers = await envelopeStickerRepo.getAllByField({ 'user_id': user._id, 'template_id': templateData._id, 'envelope_id': envelopeData._id, 'isDeleted': false });

            if (!_.isEmpty(allEnvelopeStickers) && !_.isNull(allEnvelopeStickers)) {
                let idsToDelete = [];
                idsToDelete = await allEnvelopeStickers.map(sticker => sticker._id);

                let deleted = await envelopeStickerRepo.deleteMany(idsToDelete);
                if (deleted) {
                    const processedData = req.body.envelope_stickers.map(item => {
                        item.user_id = user._id;
                        item.template_id = templateData ? mongoose.Types.ObjectId(templateData._id) : null;
                        item.envelope_id = envelopeData ? mongoose.Types.ObjectId(envelopeData._id) : null;
                        item.card_envelope_id = cardEnvelopeData ? mongoose.Types.ObjectId(cardEnvelopeData._id) : null;
                        item.sticker_id = item.sticker_id ? mongoose.Types.ObjectId(item.sticker_id) : null;
                        item.sticker_position = item.sticker_position ? item.sticker_position.trim() : '';

                        return item;
                    });

                    let savedStickers = await envelopeStickerRepo.saveMany(processedData);

                    if (savedStickers && savedStickers.length > 0) {
                        return requestHandler.sendSuccess(res, "Card envelope stickers added successfully")(savedStickers);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to add card envelope sticker at this moment!" });
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to add card envelope sticker at this moment!" });
                }
            } else {
                const processedData = req.body.envelope_stickers.map(item => {
                    item.user_id = user._id;
                    item.template_id = templateData ? mongoose.Types.ObjectId(templateData._id) : null;
                    item.envelope_id = envelopeData ? mongoose.Types.ObjectId(envelopeData._id) : null;
                    item.card_envelope_id = cardEnvelopeData ? mongoose.Types.ObjectId(cardEnvelopeData._id) : null;
                    item.sticker_id = item.sticker_id ? mongoose.Types.ObjectId(item.sticker_id) : null;
                    item.sticker_position = item.sticker_position ? item.sticker_position.trim() : '';

                    return item;
                });

                let savedStickers = await envelopeStickerRepo.saveMany(processedData);

                if (savedStickers && savedStickers.length > 0) {
                    return requestHandler.sendSuccess(res, "Card envelope stickers added successfully")(savedStickers);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to add card envelope sticker at this moment!" });
                }
            }
        } catch (error) {
            console.log("Err -->", error);
            return requestHandler.sendError(req, res, error);
        }
    };





    async addCardBackground(req, res) {
        try {
            if (_.has(req.body, "card_background_id") && req.body.card_background_id !== null && req.body.card_background_id !== '') {

                let cardBackgroundExists = await cardBackgroundRepo.getByField({ '_id': mongoose.Types.ObjectId(req.body.card_background_id), 'isDeleted': false });
                if (cardBackgroundExists && cardBackgroundExists._id) {
                    let updateData = await cardBackgroundRepo.updateById(req.body, cardBackgroundExists._id);
                    if (updateData) {
                        return requestHandler.sendSuccess(res, "Card background updated successfully")(updateData);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Sorry! Unable to update card background details at this moment." });
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Provide correct card background Id!" });
                }
            } else {
                if (!_.has(req.body, "template_id") || (_.has(req.body, "template_id") && (_.isUndefined(req.body.template_id) || _.isNull(req.body.template_id) || _.isEmpty(req.body.template_id)))) {
                    return requestHandler.sendError(req, res, { status: 400, message: "Template Id is required!" });
                };

                if (!_.has(req.body, "envelope_id") || (_.has(req.body, "envelope_id") && (_.isUndefined(req.body.envelope_id) || _.isNull(req.body.envelope_id) || _.isEmpty(req.body.envelope_id)))) {
                    return requestHandler.sendError(req, res, { status: 400, message: "Envelope Id is required!" });
                };

                if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                    return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Id is required!" });
                };

                let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

                req.body.user_id = user._id;
                req.body.template_id = req.body.template_id ? mongoose.Types.ObjectId(req.body.template_id) : null;
                req.body.envelope_id = req.body.envelope_id ? mongoose.Types.ObjectId(req.body.envelope_id) : null;
                req.body.card_envelope_id = req.body.card_envelope_id ? mongoose.Types.ObjectId(req.body.card_envelope_id) : null;
                req.body.color = req.body.color ? req.body.color.trim() : '';
                req.body.texture_id = req.body.texture_id ? mongoose.Types.ObjectId(req.body.texture_id) : null;

                let saveEnvelopeBackground = await cardBackgroundRepo.save(req.body);

                if (saveEnvelopeBackground && saveEnvelopeBackground._id) {
                    return requestHandler.sendSuccess(res, "Card envelope background added successfully")(saveEnvelopeBackground);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to add card envelope background at this moment!" });
                }
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    async addCardEnvelopeEvent(req, res) {
        try {
            if (_.has(req.body, "card_envelope_event_id") && req.body.card_envelope_event_id !== null && req.body.card_envelope_event_id !== '') {

                let cardEnvelopeEventExists = await cardEnvelopeEventRepo.getByField({ '_id': mongoose.Types.ObjectId(req.body.card_envelope_event_id), 'isDeleted': false });
                if (cardEnvelopeEventExists && cardEnvelopeEventExists._id) {

                    if (req.body.event_update_type === "before_booking") {
                        if (req.body.lat && req.body.long) {
                            let location = {
                                type: 'Point',
                                coordinates: [parseFloat(req.body.long), parseFloat(req.body.lat)]
                            };

                            req.body.location = location;
                        }

                        if (req.body.want_to_add_co_host === true && _.has(req.body, "co_hosts_arr") && _.isArray(req.body.co_hosts_arr)) {

                            let cardEnvelopeData = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeEventExists.card_envelope_id));
                            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

                            const processedData = req.body.co_hosts_arr.map(item => {
                                item.added_by_user_id = user._id;
                                item.card_envelope_id = cardEnvelopeData._id;
                                item.name = item.name ? item.name.trim() : '';
                                item.number = item.number ? item.number.trim() : '';
                                item.email = item.email ? item.email.trim().toLowerCase() : '';
                                item.isCoHost = true;

                                return item;
                            });

                            let saveRecipients = await recipientRepo.saveMany(processedData, cardEnvelopeData._id);
                            if (_.isEmpty(saveRecipients)) {
                                return requestHandler.sendError(req, res, { status: 400, message: "Unable to add co hosts due to duplicate records!" });
                            }
                        }


                        let updateData = await cardEnvelopeEventRepo.updateById(req.body, cardEnvelopeEventExists._id);
                        if (updateData) {
                            return requestHandler.sendSuccess(res, "Card envelope event updated successfully")(updateData);
                        } else {
                            return requestHandler.sendError(req, res, { status: 400, message: "Sorry! Unable to update card envelope event details at this moment." });
                        }
                    } else if (req.body.event_update_type === "after_booking") {
                        if (req.body.lat && req.body.long) {
                            let location = {
                                type: 'Point',
                                coordinates: [parseFloat(req.body.long), parseFloat(req.body.lat)]
                            };

                            req.body.location = location;
                        }

                        if (req.body.want_to_add_co_host === true && _.has(req.body, "co_hosts_arr") && _.isArray(req.body.co_hosts_arr)) {

                            let cardEnvelopeData = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeEventExists.card_envelope_id));
                            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

                            const processedData = req.body.co_hosts_arr.map(item => {
                                item.added_by_user_id = user._id;
                                item.card_envelope_id = cardEnvelopeData._id;
                                item.name = item.name ? item.name.trim() : '';
                                item.number = item.number ? item.number.trim() : '';
                                item.email = item.email ? item.email.trim().toLowerCase() : '';
                                item.isCoHost = true;

                                return item;
                            });

                            let saveRecipients = await recipientRepo.saveMany(processedData, cardEnvelopeData._id);
                            if (_.isEmpty(saveRecipients)) {
                                return requestHandler.sendError(req, res, { status: 400, message: "Unable to add co hosts due to duplicate records!" });
                            }
                        }

                        let updateData = await cardEnvelopeEventRepo.updateById(req.body, cardEnvelopeEventExists._id);
                        if (updateData) {
                            // Calling 'sendUpdateEmailToAll' for sending email to all
                            sendUpdateEmailToAll(req, res, cardEnvelopeEventExists.card_envelope_id, updateData);

                            return requestHandler.sendSuccess(res, "Card envelope event updated successfully")(updateData);
                        } else {
                            return requestHandler.sendError(req, res, { status: 400, message: "Sorry! Unable to update card envelope event details at this moment." });
                        }
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Please provide correct event update type!" });
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Provide correct card envelope event Id!" });
                }
            } else {
                if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                    return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Id is required!" });
                };

                let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

                req.body.user_id = user._id;
                req.body.card_envelope_id = req.body.card_envelope_id ? mongoose.Types.ObjectId(req.body.card_envelope_id) : null;
                req.body.event_name = req.body.event_name ? req.body.event_name.trim() : '';
                req.body.event_date = moment(req.body.event_date).format('YYYY-MM-DD');
                req.body.event_time = req.body.event_time ? req.body.event_time : 0;
                req.body.event_timezone = req.body.event_timezone ? req.body.event_timezone.trim() : '';
                req.body.event_location = req.body.event_location ? req.body.event_location.trim() : '';
                req.body.host_name = req.body.host_name ? req.body.host_name.trim() : '';
                req.body.host_phone = req.body.host_phone ? req.body.host_phone.trim() : '';
                req.body.notes = req.body.notes ? req.body.notes.trim() : '';
                // req.body.co_hosts = req.body.co_hosts ? req.body.co_hosts.trim() : '';

                if (req.body.lat && req.body.long) {
                    let location = {
                        type: 'Point',
                        coordinates: [parseFloat(req.body.long), parseFloat(req.body.lat)]
                    };

                    req.body.location = location;
                }

                let saveEnvelopeEvent = await cardEnvelopeEventRepo.save(req.body);

                if (saveEnvelopeEvent && saveEnvelopeEvent._id) {

                    // Newly added this part ---------------------------------------------
                    if (req.body.want_to_add_co_host === true && _.has(req.body, "co_hosts_arr") && _.isArray(req.body.co_hosts_arr)) {

                        const processedData = req.body.co_hosts_arr.map(item => {
                            item.added_by_user_id = req.body.user_id;
                            item.card_envelope_id = req.body.card_envelope_id;
                            item.name = item.name ? item.name.trim() : '';
                            item.number = item.number ? item.number.trim() : '';
                            item.email = item.email ? item.email.trim().toLowerCase() : '';
                            item.isCoHost = true;

                            return item;
                        });

                        let saveRecipients = await recipientRepo.saveMany(processedData, req.body.card_envelope_id);
                        if (_.isEmpty(saveRecipients)) {
                            return requestHandler.sendError(req, res, { status: 400, message: "Unable to add co hosts due to duplicate records!" });
                        }
                    }
                    // ----------------------------------------------------------------

                    return requestHandler.sendSuccess(res, "Card envelope event added successfully")(saveEnvelopeEvent);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to add card envelope event at this moment!" });
                }
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    async cancelCardEnvelopeEvent(req, res) {
        try {
            if (!_.has(req.body, "card_envelope_event_id") || (_.has(req.body, "card_envelope_event_id") && (_.isUndefined(req.body.card_envelope_event_id) || _.isNull(req.body.card_envelope_event_id) || _.isEmpty(req.body.card_envelope_event_id)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Event Id is required!" });
            };

            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));
            let eventData = await cardEnvelopeEventRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_event_id));

            if (!_.isEmpty(eventData) && eventData._id) {
                if (eventData.user_id.toString() === user._id.toString()) {
                    let bookingData = await cardBookingRepo.getByField({ 'user_id': user._id, 'card_envelope_id': eventData.card_envelope_id, 'isDeleted': false });
                    if (!_.isEmpty(bookingData) && bookingData._id) {
                        let updateEvent = await cardEnvelopeEventRepo.updateById({ 'isCancelled': true }, eventData._id);
                        if (updateEvent) {
                            await cardBookingRepo.updateById({ 'status': 'Cancelled' }, bookingData._id);

                            // Calling 'sendCancelEmailToRecipients' for sending email to recipients
                            sendCancelEmailToRecipients(req, res, bookingData.recipient_ids, eventData);

                            return requestHandler.sendSuccess(res, "Event has been cancelled successfully")(eventData);
                        }
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Something went wrong! Unable to find the booking. Please try again." });
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Sorry, you don't have permission to cancel this event!" });
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to find the event. Please enter correct Id." });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    async addCardEnvelopeQuestion(req, res) {
        try {
            if (_.has(req.body, "card_envelope_question_id") && req.body.card_envelope_question_id !== null && req.body.card_envelope_question_id !== '') {

                let cardEnvelopeQuestionExists = await cardEnvelopeQuestionRepo.getByField({ '_id': mongoose.Types.ObjectId(req.body.card_envelope_question_id), 'isDeleted': false });
                if (cardEnvelopeQuestionExists && cardEnvelopeQuestionExists._id) {
                    let updateData = await cardEnvelopeQuestionRepo.updateById(req.body, cardEnvelopeQuestionExists._id);
                    if (updateData) {
                        return requestHandler.sendSuccess(res, "Card envelope question updated successfully")(updateData);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Sorry! Unable to update card envelope question at this moment." });
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Provide correct card envelope event Id!" });
                }
            } else {
                if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                    return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Id is required!" });
                };

                let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

                req.body.user_id = user._id;
                req.body.card_envelope_id = req.body.card_envelope_id ? mongoose.Types.ObjectId(req.body.card_envelope_id) : null;
                req.body.question = req.body.question ? req.body.question.trim() : '';
                req.body.options = req.body.options ? req.body.options : [];
                req.body.isEnabled = true;
                req.body.added_by = "User"

                let saveEnvelopeQuestion = await cardEnvelopeQuestionRepo.save(req.body);

                if (saveEnvelopeQuestion && saveEnvelopeQuestion._id) {
                    return requestHandler.sendSuccess(res, "Card envelope question added successfully")(saveEnvelopeQuestion);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to add card envelope question at this moment!" });
                }
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    async listCardEnvelopeQuestion(req, res) {
        try {
            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));
            let cardEnvelopeData = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(req.query.card_envelope_id));

            if (cardEnvelopeData && cardEnvelopeData._id) {
                let allQuestions = await cardEnvelopeQuestionRepo.getAllByField({ "user_id": user._id, "card_envelope_id": cardEnvelopeData._id, "isDeleted": false });
                if (allQuestions.length > 0) {
                    return requestHandler.sendSuccess(res, "All Questions fetched successfully")(allQuestions);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "No Questions available!" });
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Oopss, No card envelope found!! Please provide correct Id." });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    async deleteCardEnvelopeQuestion(req, res) {
        try {
            let questionData = await cardEnvelopeQuestionRepo.getById(mongoose.Types.ObjectId(req.params.id));

            if (questionData && questionData._id) {
                let deleteQuestion = await cardEnvelopeQuestionRepo.delete(questionData._id);
                if (deleteQuestion) {
                    return requestHandler.sendSuccess(res, "Question has been deleted successfully")();
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Unable to delete question at this moment! Please try again later." })
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Oopss, No question found!! Please provide correct Id." });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    async addEventAttendees(req, res) {
        try {
            if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Id is required!" });
            };

            if (!_.has(req.body, "card_envelope_event_id") || (_.has(req.body, "card_envelope_event_id") && (_.isUndefined(req.body.card_envelope_event_id) || _.isNull(req.body.card_envelope_event_id) || _.isEmpty(req.body.card_envelope_event_id)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Event Id is required!" });
            };


            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));
            let cardEnvelopeData = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_id));
            let cardEnvelopeEventData = await cardEnvelopeEventRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_event_id));
            let eventHost = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelopeEventData.user_id));
            let attendingUserData = await attendingUsersRepo.getByField({ "card_envelope_id": mongoose.Types.ObjectId(req.body.card_envelope_id), "card_envelope_event_id": mongoose.Types.ObjectId(req.body.card_envelope_event_id), "user_id": mongoose.Types.ObjectId(user._id), "isRemovedFromEvent": false, "isDeleted": false });

            if (!_.isEmpty(cardEnvelopeData) && cardEnvelopeData._id) {
                if (!_.isEmpty(cardEnvelopeEventData) && cardEnvelopeEventData._id) {
                    if (attendingUserData && attendingUserData._id) {
                        return requestHandler.sendError(req, res, { status: 400, message: "Your response has already been submitted for this event!" });
                    } else {
                        let coHostExists = await recipientRepo.getByField({ 'card_envelope_id': cardEnvelopeData._id, 'email': user.email.trim(), 'isCoHost': true, 'isDeleted': false });
                        if (_.isEmpty(coHostExists) && req.body.newRecipient === true) {
                            let recipientObj = {
                                'card_envelope_id': cardEnvelopeData._id,
                                'name': user.fullName.trim(),
                                'number': user.phone.trim(),
                                'email': user.email.trim()
                            }

                            let saveRecipient = await recipientRepo.save(recipientObj);
                            let bookingData = await cardBookingRepo.getByField({ 'card_envelope_id': cardEnvelopeData._id, 'isDeleted': false });
                            let existing_recipient_ids = bookingData.recipient_ids;

                            if (!_.isEmpty(saveRecipient)) {

                                existing_recipient_ids.push(saveRecipient._id);

                                await cardBookingRepo.updateById({ 'recipient_ids': existing_recipient_ids }, bookingData._id);
                            } else {
                                return requestHandler.sendError(req, res, { status: 400, message: "Oopss!! Unable to add you as a recipient in this event. Please contact with the host." });
                            }
                        }

                        req.body.card_envelope_id = req.body.card_envelope_id ? mongoose.Types.ObjectId(req.body.card_envelope_id) : null;
                        req.body.card_envelope_event_id = req.body.card_envelope_event_id ? mongoose.Types.ObjectId(req.body.card_envelope_event_id) : null;
                        req.body.user_id = user ? mongoose.Types.ObjectId(user._id) : null;
                        req.body.status = req.body.status ? req.body.status.trim() : ""

                        let saveResponse = await attendingUsersRepo.save(req.body);
                        if (saveResponse && saveResponse._id) {

                            let chatRoomExists = await chatRoomRepo.getByField({ "card_envelope_event_id": req.body.card_envelope_event_id, "isDeleted": false });
                            if (chatRoomExists && saveResponse.status === "Attend") {
                                let members = [];
                                members = chatRoomExists.participants;
                                members.push(saveResponse.user_id);

                                await chatRoomRepo.updateById({ "participants": members }, chatRoomExists._id);
                            }

                            if (saveResponse.status === "Not Attend") {
                                let emailUserData = {
                                    name: user.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                                    host_name: eventHost.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                                    event_name: cardEnvelopeEventData.event_name,
                                    event_date: moment(cardEnvelopeEventData.event_date).format('MMMM Do YYYY, dddd'),
                                    event_time: moment(cardEnvelopeEventData.event_time, 'HH').format('hh:mm A'),
                                    event_location: cardEnvelopeEventData.event_location,
                                    guest_response: saveResponse.status=="Not Attend"?"No":"",
                                    url: url_dashboard
                                };

                                emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, user.email.trim(), `Response received for ${cardEnvelopeEventData.event_name}`, "response-submitted-noti", emailUserData);

                                let emailData = {
                                    name: user.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                                    host_name: eventHost.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                                    event_name: cardEnvelopeEventData.event_name,
                                    event_date: moment(cardEnvelopeEventData.event_date).format('MMMM Do YYYY, dddd'),
                                    event_location: cardEnvelopeEventData.event_location,
                                    guest_response: saveResponse.status=="Not Attend"?"No":"",
                                    url: url_dashboard
                                }

                                emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, eventHost.email.trim(), `Guest Response for ${cardEnvelopeEventData.event_name}`, "event-guest-response-not-attend", emailData);

                                let recipientUser = await recipientRepo.getByField({ "email": user.email, "card_envelope_id": cardEnvelopeData._id, "isDeleted": false });

                                // Find All the co hosts other than the logged in user and send emails to them ==============================
                                let allCohosts = await recipientRepo.getAllByField({ "card_envelope_id": cardEnvelopeData._id, "email": { $ne: user.email.trim() }, "isCoHost": true, "isDeleted": false });

                                if (!_.isEmpty(allCohosts) && allCohosts.length > 0) {
                                    for (let z = 0; z < allCohosts.length; z++) {
                                        let emailDataCoHost = {
                                            name: user.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                                            host_name: allCohosts[z].name.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                                            event_name: cardEnvelopeEventData.event_name,
                                            event_date: moment(cardEnvelopeEventData.event_date).format('MMMM Do YYYY, dddd'),
                                            event_location: cardEnvelopeEventData.event_location,
                                            url: url_dashboard
                                        };

                                        if (recipientUser.isCoHost === true) {
                                            emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, allCohosts[z].email.trim(), `Co-host Response for ${cardEnvelopeEventData.event_name}`, "event-guest-response-not-attend", emailDataCoHost);
                                        } else {
                                            emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, allCohosts[z].email.trim(), `Guest Response for ${cardEnvelopeEventData.event_name}`, "event-guest-response-not-attend", emailDataCoHost);
                                        }
                                    }
                                }

                            }

                            return requestHandler.sendSuccess(res, "Your response have been saved successfully.")(saveResponse);
                        } else {
                            return requestHandler.sendError(req, res, { status: 400, message: "Oopss, Unable to save your response!! Please try again later." });
                        }
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oopss, No event found!! Please provide correct Id." });
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Oopss, No card envelope found!! Please provide correct Id." });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    async updateEventAttendees(req, res) {
        try {
            if (!_.has(req.body, "attending_id") || (_.has(req.body, "attending_id") && (_.isUndefined(req.body.attending_id) || _.isNull(req.body.attending_id) || _.isEmpty(req.body.attending_id)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Attending Id is required!" });
            };

            let attendingUserData = await attendingUsersRepo.getByField({ "_id": mongoose.Types.ObjectId(req.body.attending_id), "isDeleted": false });
            let user = await userRepo.getById(mongoose.Types.ObjectId(attendingUserData.user_id));
            let cardEnvelopeEventData = await cardEnvelopeEventRepo.getById(mongoose.Types.ObjectId(attendingUserData.card_envelope_event_id));
            let eventHost = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelopeEventData.user_id));
            let allCoHosts = await recipientRepo.getAllByField({ 'card_envelope_id': attendingUserData.card_envelope_id, 'email': { $ne: user.email.trim() }, 'isCoHost': true, 'isDeleted': false });

            if (attendingUserData && attendingUserData._id) {
                let updateResponse = await attendingUsersRepo.updateById(req.body, attendingUserData._id);
                if (updateResponse) {
                    let chatRoomExists = await chatRoomRepo.getByField({ "card_envelope_event_id": attendingUserData.card_envelope_event_id, "isDeleted": false });

                    if (!_.isNull(chatRoomExists) && !_.isEmpty(chatRoomExists)) {
                        if (updateResponse.status === "Attend") {
                            let members = [];
                            members = chatRoomExists.participants;
                            members.push(updateResponse.user_id);

                            await chatRoomRepo.updateById({ "participants": members }, chatRoomExists._id);
                        } else {
                            let members = [];
                            members = chatRoomExists.participants;
                            members.pull(updateResponse.user_id);

                            await chatRoomRepo.updateById({ "participants": members }, chatRoomExists._id);
                        }
                    }

                    if (updateResponse.status === "Not Attend") {
                        // Sending email to Recipient User  ==============================
                        let emailUserData = {
                            name: user.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                            host_name: eventHost.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                            event_name: cardEnvelopeEventData.event_name,
                            event_date: moment(cardEnvelopeEventData.event_date).format('MMMM Do YYYY, dddd'),
                            event_location: cardsEnvelopeEventData.event_location,
                              url: url_dashboard
                        };

                        emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, user.email.trim(), `Response Updated`, "response-updated-noti", emailUserData);

                        // Sending email to HOST - ==============================
                        let emailData = {
                            name: user.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                            host_name: eventHost.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                            event_name: cardEnvelopeEventData.event_name,
                            event_date: moment(cardEnvelopeEventData.event_date).format('MMMM Do YYYY, dddd'),
                            event_location: cardEnvelopeEventData.event_location,
                              url: url_dashboard
                        }

                        emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, eventHost.email.trim(), `Updated Event Response`, "event-guest-response-not-attend", emailData);

                        // Find All the co hosts other than the logged in user and send emails to them ==============================
                        if (allCoHosts && allCoHosts.length > 0) {
                            for (let i = 0; i < allCoHosts.length; i++) {
                                let emailData = {
                                    name: user.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                                    host_name: allCoHosts[i].name.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                                    event_name: cardEnvelopeEventData.event_name,
                                    event_date: moment(cardEnvelopeEventData.event_date).format('MMMM Do YYYY, dddd'),
                                    event_location: cardEnvelopeEventData.event_location,
                                      url: url_dashboard
                                };

                                emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, allCoHosts[i].email.trim(), `Updated Event Response`, "event-guest-response-not-attend", emailData);

                            }
                        }
                    }

                    return requestHandler.sendSuccess(res, "Your response has been updated successfully.")(updateResponse);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Something went wrong! Please try again later." });
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Response not found for this event!" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };




    async getAttendingStatus(req, res) {
        try {
            if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Id is required!" });
            };

            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));
            let cardEnvelope = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_id));
            let recipientData = await recipientRepo.getByField({ "card_envelope_id": mongoose.Types.ObjectId(req.body.card_envelope_id), "email": user.email, "isDeleted": false });
            let attendingUserData = await attendingUsersRepo.getByField({ "card_envelope_id": mongoose.Types.ObjectId(req.body.card_envelope_id), "user_id": mongoose.Types.ObjectId(user._id), "isDeleted": false });

            if (cardEnvelope && cardEnvelope._id) {
                if (cardEnvelope.user_id.toString() === user._id.toString()) {
                    return requestHandler.sendSuccess(res, "Attending response fetched successfully.")({ 'user_response': 'Attending' });
                } else {
                    if (recipientData && recipientData._id) {
                        if (recipientData.isRemovedFromEvent === false) {
                            if (attendingUserData && attendingUserData._id) {
                                if (attendingUserData.isRemovedFromEvent === false) {
                                    if (attendingUserData.status === "Attend") {
                                        return requestHandler.sendSuccess(res, "Attending response fetched successfully.")({ 'user_response': 'Attending' });
                                    } else if (attendingUserData.status === "Not Attend") {
                                        return requestHandler.sendSuccess(res, "Attending response fetched successfully.")({ 'user_response': 'Not Attending' });
                                    } else {
                                        return requestHandler.sendSuccess(res, "Attending response fetched successfully.")({ 'user_response': 'Not Responded' });
                                    }
                                } else {
                                    return requestHandler.sendSuccess(res, "Attending response fetched successfully.")({ 'user_response': 'Removed' });
                                }
                            } else {
                                return requestHandler.sendSuccess(res, "Attending response fetched successfully.")({ 'user_response': 'Not Responded' });
                            }
                        } else {
                            return requestHandler.sendSuccess(res, "Attending response fetched successfully.")({ 'user_response': 'Removed' });
                        }
                    } else {
                        return requestHandler.sendSuccess(res, "Attending response fetched successfully.")({ 'user_response': 'Not Responded' });
                    }
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope data not found!" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    async saveQuestionResponse(req, res) {
        try {
            function generateGoogleCalendarUrl({ event_name, event_date, event_time, event_location, notes }) {
            // Format: YYYYMMDDTHHmmssZ
            const startDate = moment(event_date).format('YYYYMMDD');
            const startTime = moment(event_time, 'HH:mm').format('HHmmss');
            // For simplicity, event duration is 1 hour
            const endTime = moment(event_time, 'HH:mm').add(1, 'hour').format('HHmmss');
            const start = `${startDate}T${startTime}Z`;
            const end = `${startDate}T${endTime}Z`;

            const baseUrl = 'https://calendar.google.com/calendar/render?action=TEMPLATE';
            const text = encodeURIComponent(event_name);
            const details = encodeURIComponent(notes || '');
            const location = encodeURIComponent(event_location || '');

            return `${baseUrl}&text=${text}&dates=${start}/${end}&details=${details}&location=${location}`;
        }
         let subcategory = await subcategoryRepo.getById(mongoose.Types.ObjectId(req.body.subcategory_id));
                                console.log(subcategory,"sub category");
        
            
            if (!_.has(req.body, "card_envelope_event_id") || (_.has(req.body, "card_envelope_event_id") && (_.isUndefined(req.body.card_envelope_event_id) || _.isNull(req.body.card_envelope_event_id) || _.isEmpty(req.body.card_envelope_event_id)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Event Id is required!" });
            };


            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));
            let cardEnvelopeEventData = await cardEnvelopeEventRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_event_id));
            let cardEnvelopeData = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeEventData.card_envelope_id));
            let eventHost = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelopeEventData.user_id));
            let attendingUserData = await attendingUsersRepo.getByField({ "card_envelope_id": mongoose.Types.ObjectId(req.body.card_envelope_id), "card_envelope_event_id": mongoose.Types.ObjectId(req.body.card_envelope_event_id), "user_id": mongoose.Types.ObjectId(user._id), "isRemovedFromEvent": false, "isDeleted": false });
                
            if (!_.isEmpty(cardEnvelopeEventData) && cardEnvelopeEventData._id) {

                if (_.has(req.body, "question_answers_arr") && _.isArray(req.body.question_answers_arr) && req.body.question_answers_arr != []) {

                    const processedData = req.body.question_answers_arr.map(item => {
                        item.user_id = user._id;
                        item.card_envelope_event_id = cardEnvelopeEventData ? mongoose.Types.ObjectId(cardEnvelopeEventData._id) : null;
                        item.question_id = item.question_id ? mongoose.Types.ObjectId(item.question_id) : null;
                        item.answer = item.answer ? item.answer.trim() : '';

                        return item;
                    });

                    let savedResponses = await eventQuestionResponseRepo.saveMany(processedData);
                    if (savedResponses && savedResponses.length > 0) {

                        if (_.has(req.body, "user_comment") && req.body.user_comment !== "" && req.body.user_comment !== null) {
                            let response = await attendingUsersRepo.getByField({ "card_envelope_event_id": cardEnvelopeEventData._id, "user_id": user._id, "isRemovedFromEvent": false, "isDeleted": false });
                            if (response._id) {
                                await attendingUsersRepo.updateById({ "user_comment": req.body.user_comment.trim() }, response._id);
                            }
                        }

                        let recipientUser = await recipientRepo.getByField({ "email": user.email, "card_envelope_id": cardEnvelopeData._id, "isDeleted": false });

                           const calendarUrl = generateGoogleCalendarUrl({
                            event_name: cardEnvelopeEventData.event_name,
                            event_date: cardEnvelopeEventData.event_date,
                            event_time: moment(cardEnvelopeEventData.event_time, 'HH').format('HH:mm'),
                            event_location: cardEnvelopeEventData.event_location,
                            notes: cardEnvelopeEventData.notes !== undefined ? cardEnvelopeEventData.notes : ""
            });

                        // Sending email to Recipient User  ==============================
            
                        let emailUserData = {
                            name: user.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                            host_name: eventHost.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                            event_name: cardEnvelopeEventData.event_name,
                            event_date: moment(cardEnvelopeEventData.event_date).format('MMMM Do YYYY, dddd'),
                            event_time: moment(cardEnvelopeEventData.event_time, 'HH').format('hh:mm A'),
                            event_location: cardEnvelopeEventData.event_location,
                            guest_response:req.body.status?req.body.status==="Attend"?"Yes":"No":"",
                            url: url_dashboard,
                           calendar_url: calendarUrl ,
                           amazon_affiliate_link:subcategory&&subcategory.amazonurl?subcategory.amazonurl+amazontag:"",
                           walmart_affiliate_link:subcategory&&subcategory.walmarturl?subcategory.walmarturl+walmarttag:""    

                        };

                        emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, user.email.trim(), `Response received for ${cardEnvelopeEventData.event_name}`, "response-submitted-noti", emailUserData);

                        // Sending email to HOST - ==============================

                        let emailData = {
                            'name': eventHost.first_name.charAt(0).toUpperCase() + eventHost.first_name.slice(1),
                            'guest_name': user.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                            'event_name': cardEnvelopeEventData.event_name,
                            'event_date': moment(cardEnvelopeEventData.event_date).format('MMMM Do YYYY, dddd'),
                            "guest_response": req.body.status?req.body.status=="Attend"?"Yes":"No":"",
                             "url": url_dashboard,
                             "calendar_url": calendarUrl ,
                            "amazon_affiliate_link":subcategory&&subcategory.amazonurl?subcategory.amazonurl+amazontag:""    ,
                        "walmart_affiliate_link":subcategory&&subcategory.walmarturl?subcategory.walmarturl+walmarttag:""                        }


                        if (recipientUser.isCoHost === true) {
                            await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, eventHost.email.trim(), `Co-host Response for ${cardEnvelopeEventData.event_name}`, "event-cohost-response", emailData);
                        } else {
                            await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, eventHost.email.trim(), `Guest Response for ${cardEnvelopeEventData.event_name}`, "event-guest-response", emailData);
                        }

                        // Find All the co hosts other than the logged in user and send emails to them ==============================
                        let allCohosts = await recipientRepo.getAllByField({ "card_envelope_id": cardEnvelopeData._id, "email": { $ne: user.email.trim() }, "isCoHost": true, "isDeleted": false });

                        if (!_.isEmpty(allCohosts) && allCohosts.length > 0) {
                            for (let z = 0; z < allCohosts.length; z++) {
                                if (recipientUser.isCoHost === true) {
                                    await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, allCohosts[z].email.trim(), `Co-host Response for ${cardEnvelopeEventData.event_name}`, "event-cohost-response", emailData);
                                } else {
                                    await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, allCohosts[z].email.trim(), `Guest Response for ${cardEnvelopeEventData.event_name}`, "event-guest-response", emailData);
                                }
                            }
                        }

                        return requestHandler.sendSuccess(res, "Your response have been saved successfully.")(savedResponses);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to save your response at this moment. Please try again later." });
                    }
                } else {
                    if (_.has(req.body, "user_comment") && req.body.user_comment !== "" && req.body.user_comment !== null) {
                        let response = await attendingUsersRepo.getByField({ "card_envelope_event_id": cardEnvelopeEventData._id, "user_id": user._id, "isRemovedFromEvent": false, "isDeleted": false });
                        if (response._id) {
                            await attendingUsersRepo.updateById({ "user_comment": req.body.user_comment.trim() }, response._id);
                        }
                    }

                    let recipientUser = await recipientRepo.getByField({ "email": user.email, "card_envelope_id": cardEnvelopeData._id, "isDeleted": false });
                      const calendarUrl = generateGoogleCalendarUrl({
                event_name: cardEnvelopeEventData.event_name,
                event_date: cardEnvelopeEventData.event_date,
                event_time: moment(cardEnvelopeEventData.event_time, 'HH').format('HH:mm'),
                event_location: cardEnvelopeEventData.event_location,
                notes: cardEnvelopeEventData.notes !== undefined ? cardEnvelopeEventData.notes : ""
            });
                    // Sending email to Recipient User  ==============================

                    let emailUserData = {
                        'name': user.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                        'host_name': eventHost.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                        'event_name': cardEnvelopeEventData.event_name,
                        'event_date': moment(cardEnvelopeEventData.event_date).format('MMMM Do YYYY, dddd'),
                         "event_time": moment(cardEnvelopeEventData.event_time, 'HH').format('hh:mm A'),
                        'event_location': cardEnvelopeEventData.event_location,
                        'guest_response': req.body.status?req.body.status==="Attend"?"Yes":"No":"",
                        "url": url_dashboard,
                         "calendar_url": calendarUrl ,
                            "amazon_affiliate_link":subcategory&&subcategory.amazonurl?subcategory.amazonurl+amazontag:"",
                            "walmart_affiliate_link":subcategory&&subcategory.walmarturl?subcategory.walmarturl+walmarttag:""    
                    };
                  

                        console.log(emailUserData,"three");

                    emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, user.email.trim(), `Response received for ${cardEnvelopeEventData.event_name}`, "response-submitted-noti", emailUserData);

                    let emailData = {
                        'name': eventHost.first_name.charAt(0).toUpperCase() + eventHost.first_name.slice(1),
                        'guest_name': user.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                        'event_name': cardEnvelopeEventData.event_name,
                        'event_date': moment(cardEnvelopeEventData.event_date).format('MMMM Do YYYY, dddd'),
                        'guest_response': req.body.status?req.body.status=="Attend"?"Yes":"No":"",
                        "url": url_dashboard,
                     "calendar_url": calendarUrl ,
                      "amazon_affiliate_link":subcategory&&subcategory.amazonurl?subcategory.amazonurl+amazontag:"",
                      "walmart_affiliate_link":subcategory&&subcategory.walmarturl?subcategory.walmarturl+walmarttag:""             
                    
                    }
                                            console.log(emailUserData,"four");

                    if (recipientUser.isCoHost === true) {
                        await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, eventHost.email.trim(), `Co-host Response for ${cardEnvelopeEventData.event_name}`, "event-cohost-response", emailData);
                    } else {
                        await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, eventHost.email.trim(), `Guest Response for ${cardEnvelopeEventData.event_name}`, "event-guest-response", emailData);
                    }

                    return requestHandler.sendSuccess(res, "Your response have been saved successfully.")();
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Oopss, No event found!! Please provide correct Id." });
            }
        } catch (error) {
            console.log("Err -->", error);

            return requestHandler.sendError(req, res, error);
        }
    };




    async updateQuestionResponse(req, res) {
        try {
            if (!_.has(req.body, "card_envelope_event_id") || (_.has(req.body, "card_envelope_event_id") && (_.isUndefined(req.body.card_envelope_event_id) || _.isNull(req.body.card_envelope_event_id) || _.isEmpty(req.body.card_envelope_event_id)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Card Envelope Event Id is required!" });
            };

            if (!_.has(req.body, "question_answers_arr")) {
                return requestHandler.sendError(req, res, { status: 400, message: "Question Answers array is required!" });
            };

            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));
            let cardEnvelopeEventData = await cardEnvelopeEventRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_event_id));
            let eventHost = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelopeEventData.user_id));

            if (!_.isEmpty(cardEnvelopeEventData) && cardEnvelopeEventData._id) {

                const processedData = req.body.question_answers_arr.map(item => {
                    item.user_id = user._id;
                    item.card_envelope_event_id = cardEnvelopeEventData ? mongoose.Types.ObjectId(cardEnvelopeEventData._id) : null;
                    item.question_id = item.question_id ? mongoose.Types.ObjectId(item.question_id) : null;
                    item.answer = item.answer ? item.answer.trim() : '';

                    return item;
                });

                let updatedResponses = await eventQuestionResponseRepo.updateMany(processedData);

                if (updatedResponses && updatedResponses.modifiedCount > 0) {

                    if (_.has(req.body, "user_comment") && req.body.user_comment !== "" && req.body.user_comment !== null) {
                        let response = await attendingUsersRepo.getByField({ "card_envelope_event_id": cardEnvelopeEventData._id, "user_id": user._id, "isRemovedFromEvent": false, "isDeleted": false });
                        if (response._id) {
                            await attendingUsersRepo.updateById({ "user_comment": req.body.user_comment.trim() }, response._id);
                        }
                    }

                    let recipientUser = await recipientRepo.getByField({ "email": user.email, "card_envelope_id": cardEnvelopeEventData.card_envelope_id, "isDeleted": false });

                    // Sending email to Recipient User  ==============================
                    let emailUserData = {
                        'name': user.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                        'host_name': eventHost.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                        'event_name': cardEnvelopeEventData.event_name,
                        'event_date': moment(cardEnvelopeEventData.event_date).format('MMMM Do YYYY, dddd'),
                        'event_location': cardEnvelopeEventData.event_location,
                         "url": url_dashboard
                    };

                    emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, user.email.trim(), `Response Updated for ${cardEnvelopeEventData.event_name}`, "response-updated-noti", emailUserData);

                    // Sending email to HOST - ==============================
                    let emailData = {
                        'name': eventHost.first_name.charAt(0).toUpperCase() + eventHost.first_name.slice(1),
                        'guest_name': user.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                        'event_name': cardEnvelopeEventData.event_name,
                        'event_date': moment(cardEnvelopeEventData.event_date).format('MMMM Do YYYY, dddd'),
                        "url": url_dashboard
                    }

                    if (recipientUser.isCoHost === true) {
                        await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, eventHost.email.trim(), `Co-host Response for ${cardEnvelopeEventData.event_name}`, "event-cohost-response", emailData);
                    } else {
                        await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, eventHost.email.trim(), `Guest Response for ${cardEnvelopeEventData.event_name}`, "event-guest-response", emailData);
                    }

                    // Find All the co hosts other than the logged in user and send emails to them ==============================
                    let allCohosts = await recipientRepo.getAllByField({ "card_envelope_id": cardEnvelopeEventData.card_envelope_id, "email": { $ne: user.email.trim() }, "isCoHost": true, "isDeleted": false });

                    if (!_.isEmpty(allCohosts) && allCohosts.length > 0) {
                        for (let z = 0; z < allCohosts.length; z++) {
                            if (recipientUser.isCoHost === true) {
                                await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, allCohosts[z].email.trim(), `Co-host Response for ${cardEnvelopeEventData.event_name}`, "event-cohost-response", emailData);
                            } else {
                                await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, allCohosts[z].email.trim(), `Guest Response for ${cardEnvelopeEventData.event_name}`, "event-guest-response", emailData);
                            }
                        }
                    }

                    return requestHandler.sendSuccess(res, "Your response has been updated successfully.")(updatedResponses);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to update your response at this moment. Please try again later." });
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Oops, no event found! Please provide the correct Id." });
            }
        } catch (error) {
            console.log("Err -->", error);
            return requestHandler.sendError(req, res, error);
        }
    };





    async listCardEnvelopeEvent(req, res) {
        try {
            if (!req.query.page_no) {
                req.query.page_no = 1;
            }

            if (!req.query.page_limit) {
                req.query.page_limit = 10;
            }

            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

            let userEvents = await cardEnvelopeEventRepo.getUserEvents(req, user._id, user.email);

            if (userEvents) {

                if (userEvents.docs.length > 0) {
                    return requestHandler.sendSuccess(res, "Events fetched successfully")(userEvents);
                } else {
                    return requestHandler.sendSuccess(res, "No events available!")(userEvents);
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Oopss, Something went wrong. Please try again later" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };




    async detailsCardEnvelopeEvent(req, res) {
        try {
            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

            let eventDetails = await cardEnvelopeEventRepo.getEventDetails(mongoose.Types.ObjectId(req.params.id), user._id);

            if (eventDetails && eventDetails[0]._id) {
                return requestHandler.sendSuccess(res, "Event details fetched successfully")(eventDetails[0]);
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to fetch event details. Please provide correct Id." });
            }

        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };




    async listEventAttendees(req, res) {
        try {
            if (!req.query.page_no) {
                req.query.page_no = 1;
            }

            if (!req.query.page_limit) {
                req.query.page_limit = 10;
            }

            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));
            let event_data = await cardEnvelopeEventRepo.getById(mongoose.Types.ObjectId(req.query.card_envelope_event_id));

            let responded_users = await attendingUsersRepo.getAllByField({ "card_envelope_id": event_data.card_envelope_id, "card_envelope_event_id": event_data._id, "isRemovedFromEvent": false, "isDeleted": false });

            let responded_user_ids = [];
            for (let a = 0; a < responded_users.length; a++) {
                let userData = await userRepo.getByField({ "_id": mongoose.Types.ObjectId(responded_users[a].user_id), "isDeleted": false })
                responded_user_ids.push(userData._id);
            }


            let attendingUsers = await attendingUsersRepo.getEventAttendingUsers(req, user._id, responded_user_ids, event_data.card_envelope_id);

            if (attendingUsers) {
                if (attendingUsers.docs.length > 0) {
                    return requestHandler.sendSuccess(res, "Attending users fetched successfully")(attendingUsers);
                } else {
                    return requestHandler.sendSuccess(res, "No users available!")(attendingUsers);
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Oopss, Something went wrong. Please try again later" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };




    async detailsEventAttendees(req, res) {
        try {
            let userDetails = await attendingUsersRepo.getEventUserDetails(mongoose.Types.ObjectId(req.query.card_envelope_event_id), mongoose.Types.ObjectId(req.query.user_id));

            if (userDetails && userDetails[0]._id) {
                return requestHandler.sendSuccess(res, "Guest details fetched successfully")(userDetails[0]);
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to fetch guest details. Please provide correct Id." });
            }

        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    async saveUploadYourOwn(req, res) {
        try {
            if (!_.has(req.body, "type") || (_.has(req.body, "type") && (_.isUndefined(req.body.type) || _.isNull(req.body.type) || _.isEmpty(req.body.type)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Type is required!" });
            };

            if (!_.has(req.body, "template_id") || (_.has(req.body, "template_id") && (_.isUndefined(req.body.template_id) || _.isNull(req.body.template_id) || _.isEmpty(req.body.template_id)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Template Id is required!" });
            };

            if (!_.has(req.body, "upload_type") || (_.has(req.body, "upload_type") && (_.isUndefined(req.body.upload_type) || _.isNull(req.body.upload_type) || _.isEmpty(req.body.upload_type)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Upload Type is required!" });
            };

            if (!_.has(req.body, "file_style") || (_.has(req.body, "file_style") && (_.isUndefined(req.body.file_style) || _.isNull(req.body.file_style) || _.isEmpty(req.body.file_style)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "File style is required!" });
            };


            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

            req.body.user_id = user._id;
            req.body.template_id = req.body.template_id ? mongoose.Types.ObjectId(req.body.template_id) : null;
            req.body.upload_type = req.body.upload_type ? req.body.upload_type.trim() : '';
            req.body.file_style = req.body.file_style ? req.body.file_style.trim() : '';

            if (req.files && req.files.length) {
                req.files.forEach((file) => {
                    req.body.file = file.filename;
                });
            }

            let saveUploadedOwnTemplate = await uploadYourOwnRepo.save(req.body);

            if (saveUploadedOwnTemplate && saveUploadedOwnTemplate._id) {

                if (req.body.type === "Normal") {

                    let cardEnvelopeObj = {
                        'user_id': user._id,
                        'template_id': saveUploadedOwnTemplate.template_id,
                        'upload_your_own_id': saveUploadedOwnTemplate._id,
                    }

                    let saveCardEnvelope = await cardEnvelopeRepo.save(cardEnvelopeObj);
                    if (saveCardEnvelope && saveCardEnvelope._id) {
                        let updateUploadedOwnTemplate = await uploadYourOwnRepo.updateById({ 'card_envelope_id': saveCardEnvelope._id }, saveUploadedOwnTemplate._id);
                        if (updateUploadedOwnTemplate) {
                            return requestHandler.sendSuccess(res, "Uploaded own template has been saved successfully")(updateUploadedOwnTemplate);
                        } else {
                            return requestHandler.sendError(req, res, { status: 400, message: "Oops! error occurred. Try again later." });
                        }
                    }
                } else if (req.body.type === "Group") {

                    let multipleCardEnvelopeObj = {
                        'host_id': user._id,
                        'template_id': saveUploadedOwnTemplate.template_id,
                        'upload_your_own_id': saveUploadedOwnTemplate._id,
                    }

                    let saveCardEnvelope = await multipleCardEnvelopeRepo.save(multipleCardEnvelopeObj);
                    if (saveCardEnvelope && saveCardEnvelope._id) {
                        let updateUploadedOwnTemplate = await uploadYourOwnRepo.updateById({ 'multiple_card_envelope_id': saveCardEnvelope._id }, saveUploadedOwnTemplate._id);
                        if (updateUploadedOwnTemplate) {
                            return requestHandler.sendSuccess(res, "Uploaded own template has been saved successfully")(updateUploadedOwnTemplate);
                        } else {
                            return requestHandler.sendError(req, res, { status: 400, message: "Oops! error occurred. Try again later." });
                        }
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Please enter a proper type." });
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to save upload your own template.Try again later." });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };



};

module.exports = new CardController();




async function sendCancelEmailToRecipients(req, res, recipientsArr, eventData) {
    try {
        let allRecipeints = await recipientRepo.getAllByField({ '_id': { $in: recipientsArr }, 'isRemovedFromEvent': false, 'isDeleted': false });
        // let cardEnvelope;
        // if (cardType === 'single') {
        //     cardEnvelope = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeId));
        // } else {
        //     cardEnvelope = await multipleCardEnvelopeRepo.getById(mongoose.Types.ObjectId(multipleCardEnvelopeId));
        // }
        // let template = await templateRepo.getById(mongoose.Types.ObjectId(cardEnvelope.template_id));
        // let emailData;

        if (allRecipeints && allRecipeints.length > 0) {

            for (let a = 0; a < allRecipeints.length; a++) {

                let emailData = {
                    'name': allRecipeints[a].name.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                    'host_name': eventData.host_name ? eventData.host_name.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()) : "N/A",
                    'host_phone': eventData.host_phone ? eventData.host_phone : "N/A",
                    'event_name': eventData.event_name,
                    'event_date': moment(eventData.event_date).format('dddd, MMMM Do YYYY, h:mm A'),
                    'event_location': eventData.event_location
                };

                let sendMail = await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, allRecipeints[a].email.trim(), `Event Cancelled || ${project_name}`, "event-cancelled", emailData);

                // console.log(`Is mail sent to user ${allRecipeints[a].name}--->`, sendMail);
            }

        } else {
            return requestHandler.sendError(req, res, { status: 400, message: "No recipients available!" });
        }
    } catch (e) {
        console.log("Error while sending emails -->", e);

        return e;
    }
};


async function sendUpdateEmailToAll(req, res, cardEnvelopeId, eventData) {
    try {
        let allRecipeints = await recipientRepo.getAllByField({ 'card_envelope_id': cardEnvelopeId, 'isCoHost': false, 'isRemovedFromEvent': false, 'isDeleted': false });
        let allCoHosts = await recipientRepo.getAllByField({ 'card_envelope_id': cardEnvelopeId, 'isCoHost': true, 'isRemovedFromEvent': false, 'isDeleted': false });
        let cardEnvelope = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(cardEnvelopeId));
        let cardEnvelopeEventData = await cardEnvelopeEventRepo.getByField({ 'card_envelope_id': mongoose.Types.ObjectId(cardEnvelope._id), 'isCancelled': false, 'isDeleted': false });
        let eventHost = await userRepo.getById(mongoose.Types.ObjectId(cardEnvelopeEventData.user_id));
        let emailData;

        if (eventHost && eventHost._id) {
            emailData = {
                'name': eventHost.fullName.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                'host_name': eventData.host_name ? eventData.host_name.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()) : "N/A",
                'host_phone': eventData.host_phone ? eventData.host_phone : "N/A",
                'event_name': eventData.event_name,
                'event_date': moment(eventData.event_date).format('MMMM Do YYYY, dddd'),
                'event_time': moment(eventData.event_time, 'HH').format('hh:mm A'),
                'event_location': eventData.event_location,
                "url": url_dashboard
            }

            await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, eventHost.email.trim(), `Event Details Updated for ${eventData.event_name}`, "event-updated", emailData);
        }

        if (allCoHosts && allCoHosts.length > 0) {
            for (let b = 0; b < allCoHosts.length; b++) {
                emailData = {
                    'name': allCoHosts[b].name.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                    'host_name': eventData.host_name ? eventData.host_name.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()) : "N/A",
                    'host_phone': eventData.host_phone ? eventData.host_phone : "N/A",
                    'event_name': eventData.event_name,
                    'event_date': moment(eventData.event_date).format('MMMM Do YYYY, dddd'),
                    'event_time': moment(eventData.event_time, 'HH').format('hh:mm A'),
                    'event_location': eventData.event_location
                };

                await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, allCoHosts[b].email.trim(), `Event Details Updated`, "event-updated", emailData);
            }
        }

        if (allRecipeints && allRecipeints.length > 0) {
            for (let a = 0; a < allRecipeints.length; a++) {
                emailData = {
                    'name': allRecipeints[a].name.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
                    'host_name': eventData.host_name ? eventData.host_name.trim().replace(/\s+/g, " ").replace(/\b\w/g, c => c.toUpperCase()) : "N/A",
                    'host_phone': eventData.host_phone ? eventData.host_phone : "N/A",
                    'event_name': eventData.event_name,
                    'event_date': moment(eventData.event_date).format('MMMM Do YYYY, dddd'),
                    'event_time': moment(eventData.event_time, 'HH').format('hh:mm A'),
                    'event_location': eventData.event_location
                };

                await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, allRecipeints[a].email.trim(), `Event Details Updated`, "event-updated", emailData);
            }
        } else {
            return requestHandler.sendError(req, res, { status: 400, message: "No recipients available!" });
        }
    } catch (e) {
        console.log("Error while sending emails -->", e);

        return e;
    }
}