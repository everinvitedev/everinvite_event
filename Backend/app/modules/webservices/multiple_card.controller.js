const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const fs = require('fs');
const jwt = require('jsonwebtoken');
const roleRepo = require("role/repositories/role.repository");
const userRepo = require("user/repositories/user.repository");
const cardtemplateRepo = require("../card_template_management/repositories/card_template_management.repository");
const uploadYourOwnRepo = require("upload_your_own/repositories/upload_your_own.repository");
const categoryRepo = require('../category/repositories/category.repository');
const subcategory = require('../sub_category/repositories/sub_category.repository');
const envelopeRepo = require('../envelope/repositories/envelope.repository');
const multipleCardEnvelopeRepo = require('card/repositories/multiple_card_envelope.repository');
const multipleEnvelopeStickerRepo = require('card/repositories/multiple_envelope_sticker.repository');
const multipleCardBackgroundRepo = require('card/repositories/multiple_card_background.repository');
const recipientRepo = require("recipient/repositories/recipient.repository");
const cardEditorRepo = require("card/repositories/card_editor.repository");
const { updateById } = require('../role/repositories/role.repository');




class MultipleCardController {
    constructor() { }



    async addCardEnvelopeMultiple(req, res) {
        try {
            if (_.has(req.body, "card_envelope_id") && req.body.card_envelope_id !== null && req.body.card_envelope_id !== '' && req.body.wanna_add !== "Upload Your Own") {

                let cardEnvelopeExists = await multipleCardEnvelopeRepo.getByField({ '_id': mongoose.Types.ObjectId(req.body.card_envelope_id), 'isDeleted': false });
                if (cardEnvelopeExists && cardEnvelopeExists._id) {
                    let updateData = await multipleCardEnvelopeRepo.updateById(req.body, cardEnvelopeExists._id);
                    if (updateData) {
                        return requestHandler.sendSuccess(res, "Card envelope updated successfully")(updateData);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Sorry! Unable to update card envelope details at this moment." });
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Provide correct card envelope Id!" });
                }
            } else if (_.has(req.body, "card_envelope_id") && req.body.card_envelope_id !== null && req.body.card_envelope_id !== '' && req.body.wanna_add == "Upload Your Own") {
                let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

                let cardEnvelopeExists = await multipleCardEnvelopeRepo.getByField({ '_id': mongoose.Types.ObjectId(req.body.card_envelope_id), 'isDeleted': false });
                if (cardEnvelopeExists && cardEnvelopeExists._id) {
                    let updateData = await multipleCardEnvelopeRepo.updateById(req.body, cardEnvelopeExists._id);
                    if (updateData) {

                        let editor_obj = {
                            'multiple_card_envelope_id': cardEnvelopeExists._id,
                            'editor_id': user._id
                        }

                        await cardEditorRepo.save(editor_obj);

                        return requestHandler.sendSuccess(res, "Uploaded Own Card envelope added successfully")(updateData);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to add uploaded own card envelope at this moment!" });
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

                    req.body.host_id = user._id;
                    req.body.template_id = req.body.template_id ? mongoose.Types.ObjectId(req.body.template_id) : null;
                    req.body.envelope_id = req.body.envelope_id ? mongoose.Types.ObjectId(req.body.envelope_id) : null;
                    req.body.color = req.body.color ? req.body.color.trim() : '';
                    req.body.seal_id = req.body.seal_id ? mongoose.Types.ObjectId(req.body.seal_id) : null;
                    req.body.stamp_id = req.body.stamp_id ? mongoose.Types.ObjectId(req.body.stamp_id) : null;
                    req.body.envelope_liner_id = req.body.envelope_liner_id ? mongoose.Types.ObjectId(req.body.envelope_liner_id) : null;

                    let saveMultipleEnvelope = await multipleCardEnvelopeRepo.save(req.body);

                    if (saveMultipleEnvelope && saveMultipleEnvelope._id) {

                        let editor_obj = {
                            'multiple_card_envelope_id': saveMultipleEnvelope._id,
                            'editor_id': user._id
                        }

                        await cardEditorRepo.save(editor_obj);

                        return requestHandler.sendSuccess(res, "Card envelope added successfully")(saveMultipleEnvelope);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to add card envelope at this moment!" });
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Please enter proper wanna add!" });
                }
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    async addEnvelopeStickerMultiple(req, res) {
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
            let cardEnvelopeData = await multipleCardEnvelopeRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_id));

            let allEnvelopeStickers = await multipleEnvelopeStickerRepo.getAllByField({ 'user_id': user._id, 'template_id': templateData._id, 'envelope_id': envelopeData._id, 'isDeleted': false });

            if (!_.isEmpty(allEnvelopeStickers) && !_.isNull(allEnvelopeStickers)) {
                let idsToDelete = [];
                idsToDelete = await allEnvelopeStickers.map(sticker => sticker._id);

                let deleted = await multipleEnvelopeStickerRepo.deleteMany(idsToDelete);
                if (deleted) {
                    const processedData = req.body.envelope_stickers.map(item => {
                        item.user_id = user._id;
                        item.template_id = templateData ? mongoose.Types.ObjectId(templateData._id) : null;
                        item.envelope_id = envelopeData ? mongoose.Types.ObjectId(envelopeData._id) : null;
                        item.multiple_card_envelope_id = cardEnvelopeData ? mongoose.Types.ObjectId(cardEnvelopeData._id) : null;
                        item.sticker_id = item.sticker_id ? mongoose.Types.ObjectId(item.sticker_id) : null;
                        item.sticker_position = item.sticker_position ? item.sticker_position.trim() : '';

                        return item;
                    });

                    let savedStickers = await multipleEnvelopeStickerRepo.saveMany(processedData);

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
                    item.multiple_card_envelope_id = cardEnvelopeData ? mongoose.Types.ObjectId(cardEnvelopeData._id) : null;
                    item.sticker_id = item.sticker_id ? mongoose.Types.ObjectId(item.sticker_id) : null;
                    item.sticker_position = item.sticker_position ? item.sticker_position.trim() : '';

                    return item;
                });

                let savedStickers = await multipleEnvelopeStickerRepo.saveMany(processedData);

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




    async addCardBackgroundMultiple(req, res) {
        try {
            if (_.has(req.body, "card_background_id") && req.body.card_background_id !== null && req.body.card_background_id !== '') {

                let cardBackgroundExists = await multipleCardBackgroundRepo.getByField({ '_id': mongoose.Types.ObjectId(req.body.card_background_id), 'isDeleted': false });
                if (cardBackgroundExists && cardBackgroundExists._id) {
                    let updateData = await multipleCardBackgroundRepo.updateById(req.body, cardBackgroundExists._id);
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
                req.body.multiple_card_envelope_id = req.body.card_envelope_id ? mongoose.Types.ObjectId(req.body.card_envelope_id) : null;
                req.body.color = req.body.color ? req.body.color.trim() : '';
                req.body.texture_id = req.body.texture_id ? mongoose.Types.ObjectId(req.body.texture_id) : null;

                let saveEnvelopeBackground = await multipleCardBackgroundRepo.save(req.body);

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




    async deleteCardEnvelopeMultiple(req, res) {
        try {
            if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                return requestHandler.sendError(req, res, { status: 404, message: "Card Envelope Id is required!" });
            };
            let cardEnvelopeData = await multipleCardEnvelopeRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_id));


            if (!_.isEmpty(cardEnvelopeData) && !_.isNull(cardEnvelopeData)) {
                let allEnvelopeStickers = await multipleEnvelopeStickerRepo.getAllByField({ 'user_id': mongoose.Types.ObjectId(req.user._id), 'multiple_card_envelope_id': mongoose.Types.ObjectId(req.body.card_envelope_id), 'isDeleted': false });

                let allCardBackground = await multipleCardBackgroundRepo.getByField({ 'user_id': mongoose.Types.ObjectId(req.user._id), 'multiple_card_envelope_id': cardEnvelopeData._id, 'isDeleted': false });

                if (!_.isEmpty(allEnvelopeStickers)) {
                    let rsltArr = allEnvelopeStickers.map(sticker => sticker._id);

                    await multipleEnvelopeStickerRepo.deleteMany(rsltArr);
                }

                if (allCardBackground && allCardBackground._id) {
                    await multipleCardBackgroundRepo.delete(mongoose.Types.ObjectId(allCardBackground._id));
                }

                await multipleCardEnvelopeRepo.delete(mongoose.Types.ObjectId(cardEnvelopeData._id));

                return requestHandler.sendSuccess(res, "Card envelope has been deleted successfully")();
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Unable to find card envelope at this moment !" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };




    async addUpdateEditorResponse(req, res) {
        try {
            if (!_.has(req.body, "card_envelope_id") || (_.has(req.body, "card_envelope_id") && (_.isUndefined(req.body.card_envelope_id) || _.isNull(req.body.card_envelope_id) || _.isEmpty(req.body.card_envelope_id)))) {
                return requestHandler.sendError(req, res, { status: 404, message: "Card Envelope Id is required!" });
            };

            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));

            if (req.body.response_type === "Host") {
                if (_.has(req.body, "card_editor_id") && req.body.card_editor_id !== null && req.body.card_editor_id !== '') {
                    let cardEditor = await cardEditorRepo.getByField({ "multiple_card_envelope_id": mongoose.Types.ObjectId(req.body.card_envelope_id), "_id": mongoose.Types.ObjectId(req.body.card_editor_id), "isDeleted": false });
                    if (!_.isEmpty(cardEditor) && cardEditor._id) {
                        let updateReponse = await cardEditorRepo.updateById(req.body, cardEditor._id);
                        if (updateReponse) {
                            return requestHandler.sendSuccess(res, "Response has been updated successfully")(updateReponse);
                        } else {
                            return requestHandler.sendError(req, res, { status: 400, message: "Unable to update the response at this moment !" });
                        }
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Something went wrong!! Unable to update the response at this moment !" });
                    }
                } else {
                    let hostResponse = await cardEditorRepo.getByField({ "multiple_card_envelope_id": mongoose.Types.ObjectId(req.body.card_envelope_id), "editor_id": user._id, "isDeleted": false });

                    if (!_.isEmpty(hostResponse) && hostResponse._id) {

                        if (req.files && req.files.length) {
                            for (let file of req.files) {
                                if (file.fieldname === "image") {
                                    req.body.image = file.filename;
                                } else if (file.fieldname === "sticker_img") {
                                    req.body.sticker_img = file.filename;
                                } else {
                                    req.body[file.fieldname] = file.filename;
                                }
                            }
                        }

                        let updateHostReponse = await cardEditorRepo.updateById(req.body, hostResponse._id);
                        if (updateHostReponse) {
                            return requestHandler.sendSuccess(res, "Your response has been added successfully")(updateHostReponse);
                        } else {
                            return requestHandler.sendError(req, res, { status: 400, message: "Unable to update the response at this moment !" });
                        }
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Something went wrong!! Can't find your response. Try again later!" });
                    }
                }
            } else if (req.body.response_type === "Editor") {
                let cardEnvelopeData = await multipleCardEnvelopeRepo.getById(mongoose.Types.ObjectId(req.body.card_envelope_id));
                if (!_.isEmpty(cardEnvelopeData) && !_.isNull(cardEnvelopeData)) {

                    if (_.has(req.body, "card_editor_id") && req.body.card_editor_id !== null && req.body.card_editor_id !== '') {
                        let cardEditor = await cardEditorRepo.getByField({ "multiple_card_envelope_id": mongoose.Types.ObjectId(cardEnvelopeData._id), "_id": mongoose.Types.ObjectId(req.body.card_editor_id), "isDeleted": false });
                        if (!_.isEmpty(cardEditor) && cardEditor._id) {
                            let updateReponse = await cardEditorRepo.updateById(req.body, cardEditor._id);
                            if (updateReponse) {
                                return requestHandler.sendSuccess(res, "Your response has been updated successfully")(updateReponse);
                            } else {
                                return requestHandler.sendError(req, res, { status: 400, message: "Unable to update your response at this moment !" });
                            }
                        } else {
                            return requestHandler.sendError(req, res, { status: 400, message: "Something went wrong!! Unable to update the response as it's not found !" });
                        }
                    } else {
                        req.body.multiple_card_envelope_id = cardEnvelopeData ? cardEnvelopeData._id : null
                        req.body.editor_id = user ? user._id : null;
                        req.body.message = req.body.message ? req.body.message.trim() : '';
                        req.body.signature = req.body.signature ? req.body.signature.trim() : '';
                        req.body.message_style = req.body.message_style ? req.body.message_style.trim() : '';

                        if (req.files && req.files.length) {
                            for (let file of req.files) {
                                if (file.fieldname === "image") {
                                    req.body.image = file.filename;
                                } else if (file.fieldname === "sticker_img") {
                                    req.body.sticker_img = file.filename;
                                } else {
                                    req.body[file.fieldname] = file.filename;
                                }
                            }
                        }

                        let saveEditorResponse = await cardEditorRepo.save(req.body);
                        if (saveEditorResponse && saveEditorResponse._id) {
                            return requestHandler.sendSuccess(res, "Your response has been added successfully")(saveEditorResponse);
                        } else {
                            return requestHandler.sendError(req, res, { status: 400, message: "Unable to add your response at this moment !" });
                        }
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Unable to find card envelope at this moment! Please provide correct Id." });
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Please enter a proper response type!" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };


};

module.exports = new MultipleCardController();