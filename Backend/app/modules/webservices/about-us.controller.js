
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const aboutUsRepo = require("../aboutUs/repositories/aboutUs.repository");
const e = require('connect-flash');
const utils = require("../../helper/utils");



class AboutUsController {
    constructor() { }

    /* @Method: About Us
    // @Description: about us details
    */
    async details(req, res) {
        try {

            let aboutUsDetails = await aboutUsRepo.getByField({ isDeleted: false, "status": "Active" });
            if (!_.isEmpty(aboutUsDetails)) {
                const features = [
                    {
                        title: aboutUsDetails.section_3_title,
                        description: aboutUsDetails.section_3_description,
                        image: aboutUsDetails.section_3_image
                    },
                    {
                        title: aboutUsDetails.section_4_title,
                        description: aboutUsDetails.section_4_description,
                        image: aboutUsDetails.section_4_image
                    },
                    {
                        title: aboutUsDetails.section_5_title,
                        description: aboutUsDetails.section_5_description,
                        image: aboutUsDetails.section_5_image
                    },
                    {
                        title: aboutUsDetails.section_6_title,
                        description: aboutUsDetails.section_6_description,
                        image: aboutUsDetails.section_6_image
                    }
                ];

                const responseData = {
                    _id: aboutUsDetails._id,
                    header_title: aboutUsDetails.header_title,
                    header_image_1: aboutUsDetails.header_image_1,
                    header_image_2: aboutUsDetails.header_image_2,
                    header_description: aboutUsDetails.header_description,
                    slug: aboutUsDetails.slug,
                    section_1_title: aboutUsDetails.section_1_title,
                    section_1_description: aboutUsDetails.section_1_description,
                    section_1_image: aboutUsDetails.section_1_image,
                    section_2_title: aboutUsDetails.section_2_title,
                    section_2_description: aboutUsDetails.section_2_description,
                    features: features,
                    seo_page_name: aboutUsDetails.seo_page_name,
                    seo_page_url: aboutUsDetails.seo_page_url,
                    seo_meta_title: aboutUsDetails.seo_meta_title,
                    seo_meta_keyword: aboutUsDetails.seo_meta_keyword,
                    seo_meta_description: aboutUsDetails.seo_meta_description,
                    seo_og_title: aboutUsDetails.seo_og_title,
                    seo_og_description: aboutUsDetails.seo_og_description,
                    seo_canonical_url: aboutUsDetails.seo_canonical_url,
                    seo_robots_meta_tag: aboutUsDetails.seo_robots_meta_tag,
                    seo_og_graph_image: aboutUsDetails.seo_og_graph_image
                };

                requestHandler.sendSuccess(res, "About Us details fetched successfully.")(responseData);
            } else {
                requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')();
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };

};

module.exports = new AboutUsController();
