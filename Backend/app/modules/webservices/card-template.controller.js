
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const cardtemplateRepo = require("../card_template_management/repositories/card_template_management.repository");
const categoryRepo = require('../category/repositories/category.repository');
const subcategory = require('../sub_category/repositories/sub_category.repository');
const favouritecardRepo = require('../favourite_card/repositories/favourite_card.repository');
const cardEnvelopeRepo = require('card/repositories/card_envelope.repository');
const e = require('connect-flash');
const utils = require("../../helper/utils");



class CardTemplateController {
    constructor() { }

    /* @Method: Card Template List
    // @Description: card template list
    */
    async list(req, res) {
        try {
            const token = req.headers['x-access-token'] || req.headers['token'];
            if (token) {
                const decoded = jwt.verify((req.headers['x-access-token']), config.auth.jwtSecret);
                const userId = decoded.id;
                req.user = userId;
                let gettemplateList = await cardtemplateRepo.getAllCardListByUser(req);

                if (!_.isEmpty(gettemplateList)) {
                    return requestHandler.sendSuccess(res, "Card Template  list fetched successfully")(gettemplateList);
                } else {
                    return requestHandler.throwError(400, 'Bad Request', 'Oops!No data fiund')();
                }
            } else { 
                let gettemplateList = await cardtemplateRepo.getAllCardList(req);
                if (!_.isEmpty(gettemplateList)) {
                    return requestHandler.sendSuccess(res, "Card Template  list fetched successfully")(gettemplateList);
                } else {
                    return requestHandler.throwError(400, 'Bad Request', 'Oops!No data fiund')();
                }
            }

        } catch (error) {
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    }
    /*
    //@Method: Card Template List
    // @Description: card template list
    */

    async keywordsearchList(req, res) {
        try {
            let searchValue = req.query.search ? req.query.search.trim() : '';

            if (!searchValue) {
                return requestHandler.sendSuccess(res, "Search list fetched successfully")({
                    card: [],
                    sub_categories: [],
                    categories: []
                });
            }
            const regexPattern = new RegExp(`\\b${searchValue.split('').join('.*')}.*`, 'i');
            let getTemplateList = await cardtemplateRepo.getAllByField({
                isDeleted: false, status: "Active",
                $or: [
                    { title: { $regex: regexPattern } },
                    { type: { $regex: regexPattern } }
                ]
            });
            let getAllCategoryList = await categoryRepo.getAllByField({
                isDeleted: false, status: "Active",
                title: { $regex: regexPattern }
            });
            let getAllSubCategoryList = await subcategory.getAllByField({
                isDeleted: false, status: "Active",
                title: { $regex: regexPattern }
            });
            let responseData = {
                card: getTemplateList || [],
                sub_categories: getAllSubCategoryList || [],
                categories: getAllCategoryList || []
            };
            if (!_.isEmpty(getTemplateList) || !_.isEmpty(getAllCategoryList) || !_.isEmpty(getAllSubCategoryList)) {
                return requestHandler.sendSuccess(res, "Search list fetched successfully")(responseData);
            } else {
                return requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')(res);
            }

        } catch (error) {
            console.error('Unexpected error:', error);
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    }

    /* @Method: Card Template List
    // @Description: card template list
    */
    async featurelist(req, res) {
        try {
            let getFeatureList = await cardtemplateRepo.getAllFeaturedList(req);
            if (!_.isEmpty(getFeatureList)) {
                return requestHandler.sendSuccess(res, "Features list fetched successfully")(getFeatureList);
            } else {
                return requestHandler.throwError(400, 'Bad Request', 'Oops!No data found')();
            }
        } catch (error) {
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    }





    async addFavourite(req, res) {
        try {
            if (!req.body?.template_id?.trim()) {
                return requestHandler.throwError(400, 'Bad Request', 'Template Id is rquired')(res);
            }
            let isCardExists = await favouritecardRepo.getByField({
                isDeleted: false,
                status: "Active",
                template_id: mongoose.Types.ObjectId(req.body.template_id),
                user_id: mongoose.Types.ObjectId(req.user._id)
            });
            req.body.user_id = mongoose.Types.ObjectId(req.user._id);
            req.body.isFavourite = true;
            if (_.isEmpty(isCardExists)) {
                let saveFavouriteCard = await favouritecardRepo.save(req.body);
                if (!_.isEmpty(saveFavouriteCard)) {
                    return requestHandler.sendSuccess(res, 'Favourite card save succesfully')(saveFavouriteCard);
                }
                else {
                    return requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')(res);
                }
            } else {
                let deleteFavourite = await favouritecardRepo.remove({
                    _id: mongoose.Types.ObjectId(isCardExists._id)
                });
                if (deleteFavourite) {
                    return requestHandler.sendSuccess(res, 'Favourite card removed successfully')();
                } else {
                    return requestHandler.throwError(400, 'Bad Request', 'Oops! Could not remove the card from favorites')(res);
                }
            }
        } catch (error) {
            console.error('Unexpected error:', error);
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    }
    async favouriteList(req, res) {
        try {
            let getFavouriteList = await favouritecardRepo.getAllFavouriteCard(req);
            if (!_.isEmpty(getFavouriteList)) {
                return requestHandler.sendSuccess(res, "Favourite card list fetched successfully")(getFavouriteList);
            } else {
                return requestHandler.throwError(400, 'Bad Request', 'Oops!No data found')();
            }
        } catch (error) {
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    };








    /*@Methode: Card Details
    //@Description: card template details 
    */

    async details(req, res) {
        try {
            if (!req.query?.template_id?.trim()) {
                return requestHandler.throwError(400, 'Bad Request', 'Template Id is required')(res);
            }

            const token = req.headers['x-access-token'] || req.headers['token'];
            if (token) {
                if (_.has(req.query, 'card_envelope_id') && req.query.card_envelope_id !== '' && req.query.card_envelope_id !== null) {
                    const decoded = jwt.verify((req.headers['x-access-token']), config.auth.jwtSecret);
                    const userId = decoded.id;

                    let getDetails = await cardtemplateRepo.getDetails(userId, mongoose.Types.ObjectId(req.query.card_envelope_id), mongoose.Types.ObjectId(req.query.template_id));
                    if (!_.isEmpty(getDetails)) {
                        return requestHandler.sendSuccess(res, "Card Template details fetched successfully!!!")(getDetails[0]);
                    } else {
                        return requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')(res);
                    }
                } else {
                    let getDetails = await cardtemplateRepo.getDetailsWithoutToken(mongoose.Types.ObjectId(req.query.template_id));

                    if (!_.isEmpty(getDetails)) {
                        return requestHandler.sendSuccess(res, "Card Template details fetched successfully!!!")(getDetails[0]);
                    } else {
                        return requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')(res);
                    }
                }
            } else {
                let getDetails = await cardtemplateRepo.getDetailsWithoutToken(mongoose.Types.ObjectId(req.query.template_id));

                if (!_.isEmpty(getDetails)) {
                    return requestHandler.sendSuccess(res, "Card Template details fetched successfully!!!")(getDetails[0]);
                } else {
                    return requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')(res);
                }
            }
        } catch (error) {
            console.error('Unexpected error:', error);
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(error);
        }
    };





    /*@Methode: Card Details
    //@Description: card template details 
    */
    async detailsMultiple(req, res) {
        try {
            if (!req.query?.template_id?.trim()) {
                return requestHandler.throwError(400, 'Bad Request', 'Template Id is required')(res);
            }

            const token = req.headers['x-access-token'] || req.headers['token'];
            if (token) {
                if (_.has(req.query, 'card_envelope_id') && req.query.card_envelope_id !== '' && req.query.card_envelope_id !== null && !_.has(req.query, 'host_id')) {

                    const decoded = jwt.verify((req.headers['x-access-token']), config.auth.jwtSecret);
                    const userId = decoded.id;

                    let getDetails = await cardtemplateRepo.getDetailsMultiple(userId, mongoose.Types.ObjectId(req.query.card_envelope_id), mongoose.Types.ObjectId(req.query.template_id));
                    if (!_.isEmpty(getDetails)) {
                        return requestHandler.sendSuccess(res, "Card Template details fetched successfully!!!")(getDetails[0]);
                    } else {
                        return requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')(res);
                    }
                } else if (req.query.card_envelope_id && req.query.host_id) {

                    const hostId = req.query.host_id;

                    let getDetails = await cardtemplateRepo.getDetailsMultipleHost(hostId, mongoose.Types.ObjectId(req.query.card_envelope_id), mongoose.Types.ObjectId(req.query.template_id));
                    if (!_.isEmpty(getDetails)) {
                        return requestHandler.sendSuccess(res, "Card Template details fetched successfully!!!")(getDetails[0]);
                    } else {
                        return requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')(res);
                    }
                } else {
                    let getDetails = await cardtemplateRepo.getDetailsWithoutToken(mongoose.Types.ObjectId(req.query.template_id));

                    if (!_.isEmpty(getDetails)) {
                        return requestHandler.sendSuccess(res, "Card Template details fetched successfully!!!")(getDetails[0]);
                    } else {
                        return requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')(res);
                    }
                }
            } else {
                if (req.query.card_envelope_id && req.query.host_id) {
                    const hostId = req.query.host_id;

                    let getDetails = await cardtemplateRepo.getDetailsMultipleHost(hostId, mongoose.Types.ObjectId(req.query.card_envelope_id), mongoose.Types.ObjectId(req.query.template_id));
                    if (!_.isEmpty(getDetails)) {
                        return requestHandler.sendSuccess(res, "Card Template details fetched successfully!!!")(getDetails[0]);
                    } else {
                        return requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')(res);
                    }
                } else {
                    let getDetails = await cardtemplateRepo.getDetailsWithoutToken(mongoose.Types.ObjectId(req.query.template_id));

                    if (!_.isEmpty(getDetails)) {
                        return requestHandler.sendSuccess(res, "Card Template details fetched successfully!!!")(getDetails[0]);
                    } else {
                        return requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')(res);
                    }
                }

            }
        } catch (error) {
            console.error('Unexpected error:', error);
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(error);
        }
    };





    async updateTemplate(req, res) {
        try {
            if (!req.body?.template_id?.trim()) {
                return requestHandler.throwError(400, 'Bad Request', 'Template Id is required')(res);
            }

            if (!req.body?.card_text?.trim()) {
                return requestHandler.throwError(400, 'Bad Request', 'Card Text is required')(res);
            }

            let template = await cardtemplateRepo.getById(mongoose.Types.ObjectId(req.body.template_id));

            if (!_.isEmpty(template)) {

                let updateText = await cardtemplateRepo.updateById(req.body, template._id)

                if (!_.isEmpty(updateText)) {
                    return requestHandler.sendSuccess(res, "Card template updated successfully")(updateText);
                } else {
                    return requestHandler.throwError(400, 'Bad Request', 'Oops! Unable to update. Some error occured.')();
                }
            } else {
                return requestHandler.throwError(400, 'Bad Request', 'Unable to find Template. Please provide correct Id')();
            }
        } catch (error) {
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    };




    async trendingList(req, res) {
        try {
            if (!req.body.page) {
                req.body.page = 1;
            }

            if (!req.body.perpage) {
                req.body.perpage = 10;
            }

            const token = req.headers['x-access-token'] || req.headers['token'];
            if (token) {
                let getTrendingList = await cardtemplateRepo.getAllTrendingCards(req);
                if (!_.isEmpty(getTrendingList)) {
                    return requestHandler.sendSuccess(res, "Trending card list fetched successfully")(getTrendingList);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops!! No trending data found" });
                }
            } else {
                let getTrendingList = await cardtemplateRepo.getAllTrendingCards(req);
                if (!_.isEmpty(getTrendingList)) {
                    return requestHandler.sendSuccess(res, "Trending card list fetched successfully")(getTrendingList);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops!! No trending data found" });
                }
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };




    async seoDetails(req, res) {
        try {
            if (!req.query?.card_envelope_id?.trim()) {
                return requestHandler.throwError(400, 'Bad Request', 'Card Envelope Id is required')(res);
            }

            let cardEnvelope = await cardEnvelopeRepo.getById(mongoose.Types.ObjectId(req.query.card_envelope_id));
            let templateDetails = await cardtemplateRepo.getById(mongoose.Types.ObjectId(cardEnvelope.template_id));

            if (!_.isEmpty(cardEnvelope)) {
                if (!_.isEmpty(templateDetails)) {
                    let details = {
                        'title': templateDetails.title,
                        'description': templateDetails.description,
                        'thumbnail_image': templateDetails.thumbnail_image
                    };

                    return requestHandler.sendSuccess(res, "Template details successfully")(details);
                } else {
                    return requestHandler.throwError(400, 'Bad Request', 'Unable to find template. Please provide correct Id')();
                }
            } else {
                return requestHandler.throwError(400, 'Bad Request', 'Unable to find card envelope. Please provide correct Id')();
            }
        } catch (error) {
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    };


};

module.exports = new CardTemplateController();
