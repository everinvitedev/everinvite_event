const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const mongoose = require('mongoose');
const homeRepo = require('../repositories/home.repository');



class HomeSeoController {
    constructor() {
        this.homeSeo = [];
    }



    /* @Method: edit
    // @Description: To get all the Home Page SEO from DB
    */
    async edit(req, res) {
        try {
            const getaboutUsData = await homeRepo.getByFieldSEO({ "isDeleted": false });

            res.render('home/views/seo_edit.ejs', {
                page_name: 'home-seo-management',
                page_title: 'Edit Home SEO',
                user: req.user,
                response: getaboutUsData
            });
        } catch (e) {
            return res.status(500).send({ message: e.message });
        }
    };




    /* @Method: update
    // @Description: Home Page SEO update action
    */
    async update(req, res) {
        try {
            const homeSeoId = mongoose.Types.ObjectId(req.body.id);

            if (req.files && req.files.length) {
                for (let file of req.files) {
                    req.body[file.fieldname] = file.filename;
                }
            }

            if (req.body.seo_schema) {
                req.body.seo_schema = JSON.stringify(req.body.seo_schema, null, 2);
            }

            let homeSeoUpdate = await homeRepo.updateByIdSEO(req.body, homeSeoId)
            if (homeSeoUpdate && homeSeoUpdate._id) {
                req.flash('success', "Home Seo content Updated Successfully");
            } else {
                req.flash('error', "Failed to update Home Seo content!");
            }
            res.redirect(namedRouter.urlFor('home-seo.edit'));
        } catch (e) {
            return res.status(500).send({ message: e.message });
        }
    };


};

module.exports = new HomeSeoController();