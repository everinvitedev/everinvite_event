const aboutUsRepo = require('../repositories/aboutUs.repository');
const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const mongoose = require('mongoose');
const slug = require('slugify');


class AboutUsController {
    constructor() {
        this.aboutUs = [];
    }

    /* @Method: edit
    // @Description: To get all the about us from DB
    */
    async edit(req, res) {
        try {
            const getaboutUsData = await aboutUsRepo.getByField({ "isDeleted": false, "status": "Active" });
            res.render('aboutUs/views/edit.ejs', {
                page_name: 'about-us-management',
                page_title: 'About Us Edit',
                user: req.user,
                response: getaboutUsData
            });
        } catch (e) {
            return res.status(500).send({ message: e.message });
        }
    };

    /* @Method: getAll
    // @Description: To get all the about us from DB action
    */
    async getAll(req, res) {
        try {
            let start = parseInt(req.body.start);
            let length = parseInt(req.body.length);
            let currentPage = 1;
            if (start > 0) {
                currentPage = parseInt((start + length) / length);
            }
            req.body.page = currentPage;
            let aboutUs = await aboutUsRepo.getAll(req);
            let data = {
                "recordsTotal": aboutUs.total,
                "recordsFiltered": aboutUs.total,
                "data": aboutUs.docs
            };
            return {
                status: 200,
                data: data,
                message: `Data fetched successfully.`
            };
        } catch (e) {
            return { status: 500, data: [], message: e.message };
        }
    };

    /* @Method: update
    // @Description: aboutUs update action
    */
    async update(req, res) {
        try {

            const aboutUsId = mongoose.Types.ObjectId(req.body.id);
            if (req.files && req.files.length) {
                for (let file of req.files) {
                    req.body[file.fieldname] = file.filename;
                }
            }

            const slug_data = slug(req.body.section_1_title.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
            req.body.slug = slug_data;

            if (req.body.seo_schema) {
                req.body.seo_schema = JSON.stringify(req.body.seo_schema, null, 2); 
            }

            let aboutUsUpdate = await aboutUsRepo.updateById(req.body, aboutUsId)
            if (aboutUsUpdate && aboutUsUpdate._id) {
                req.flash('success', "About Us Updated Successfully");
            } else {
                req.flash('error', "Failed to update About Us content!");
            }
            res.redirect(namedRouter.urlFor('about-us.edit'));
        } catch (e) {
            console.log(e);
            return res.status(500).send({ message: e.message });
        }
    };

}

module.exports = new AboutUsController();