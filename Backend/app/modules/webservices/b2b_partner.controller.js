
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const userRepo = require("../user/repositories/user.repository");
const businessRepo = require("../b2b_partners/repositories/b2b_partners.repository");
const b2bPromoRedeemRepo = require("../b2b_partners/repositories/b2b_promo_redeem.repository");
const e = require('connect-flash');
const utils = require("../../helper/utils");
const { v4: uuidv4 } = require('uuid');
const slug = require('slugify');

class BrandController {
    constructor() { }

    /* @Method: Brand
    // @Description: brand insert
    */
    async insert(req, res) {
        try {
            if (!req.body?.name || req.body.name.trim() === '') {
                return requestHandler.throwError(400, 'Bad Request', 'Company Name is required')();
            }
            if (!req.body?.email || req.body.email.trim() === '') {
                return requestHandler.throwError(400, 'Bad Request', 'Company Email is required')();
            }
            if (!req.body?.phone || req.body.phone.trim() === '') {
                return requestHandler.throwError(400, 'Bad Request', 'Contact Number is required')();
            }
            if (!req.body?.address || req.body.address.trim() === '') {
                return requestHandler.throwError(400, 'Bad Request', 'Address is required')();
            }
            let isPartnerExists = await businessRepo.getByField({
                isDeleted: false, status: "Active",
                name: req.body.name
            });
            const slug_data = slug(req.body.name.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
            // const uniqueTrackingId = uuidv4().split('-')[0];
            // const uniqueLink = `${process.env.WEB_FRONTEND_URL}/${uniqueTrackingId}`;
            req.body.slug = slug_data;
            // req.body.trackingId = uniqueTrackingId
            req.body.status = 'Inactive';

            if (_.isEmpty(isPartnerExists)) {
                let savePartner = await businessRepo.save(req.body);
                if (!_.isEmpty(savePartner)) {
                    return requestHandler.sendSuccess(res, "Company details saved successfully")(savePartner);
                } else {
                    return requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')();
                }
            } else {
                return requestHandler.throwError(400, 'Bad Request', 'Company with the same name already exists')();
            }

        } catch (error) {
            console.log("error------->", error.message);
            return requestHandler.sendError(req, res, error);  // Ensure this handles the res object properly
        }
    };





    async redeemPromoCode(req, res) {
        try {
            if (!_.has(req.body, "promo_code") || (_.has(req.body, "promo_code") && (_.isUndefined(req.body.promo_code) || _.isNull(req.body.promo_code) || _.isEmpty(req.body.promo_code)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Promo Code is required!" });
            };

            let user = await userRepo.getById(mongoose.Types.ObjectId(req.user._id));
            let b2b_data = await businessRepo.getByField({ 'promo_code': req.body.promo_code.trim(), 'isDeleted': false });

            if (b2b_data && b2b_data._id) {

                if (_.has(req.body, "card_envelope_id") && req.body.card_envelope_id !== null && req.body.card_envelope_id !== "") {
                    let alreadyRedeemed = await b2bPromoRedeemRepo.getByField({ 'user_id': user._id, 'b2b_partner_id': b2b_data._id, 'promo_code': req.body.promo_code.trim(), 'status': 'Redeemed', 'isDeleted': false });
                    if (alreadyRedeemed && alreadyRedeemed._id) {
                        return requestHandler.sendError(req, res, { status: 400, message: "You have already redeemed this promo code!" });
                    } else {
                        let currentDate = moment();
                        let validityEndDate = moment(b2b_data.validity_end_date);

                        if (currentDate.isSameOrBefore(validityEndDate)) {
                            let resultObj = {
                                'user_id': user._id,
                                'b2b_partner_id': b2b_data._id,
                                'promo_code': b2b_data.promo_code,
                                'status': 'Redeemed'
                            }

                            let saveRedeem = await b2bPromoRedeemRepo.save(resultObj);
                            if (saveRedeem && saveRedeem._id) {
                                return requestHandler.sendSuccess(res, "Promo code redeemed successfully")(saveRedeem);
                            } else {
                                return requestHandler.sendError(req, res, { status: 400, message: "Oops Something went wrong!! Please try again later." });
                            }
                        } else {
                            return requestHandler.sendError(req, res, { status: 400, message: "Oops!! Promo code has expired." });
                        }
                    }
                } else {
                    let currentDate = moment();
                    let validityEndDate = moment(b2b_data.validity_end_date);

                    if (currentDate.isBefore(validityEndDate)) {
                        let result = {
                            'status': "Valid"
                        };

                        return requestHandler.sendSuccess(res, "Promo code status fetched successfully")(result);
                    } else {
                        let result = {
                            'status': "Expired"
                        };

                        return requestHandler.sendSuccess(res, "Promo code status fetched successfully")(result);
                    }
                }
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "No B2B partner available with this promo code! Please provide a valid one." });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };

};

module.exports = new BrandController();
