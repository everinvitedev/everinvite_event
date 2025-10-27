const express = require('express');
const mongoose = require('mongoose');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const fs = require('fs');
const contactUsCmsRepo = require('contactUsCms/repositories/contactUsCms.repository');
const mailer = require("../../../helper/mailer");


class ContactUsCmsController {


    /* @Method: edit
    // @Description: To get all the Contact Us CMS from DB
    */
    async edit(req, res) {
        try {
            const getcontactUsCmsData = await contactUsCmsRepo.getByField({ "isDeleted": false });

            res.render('contactUsCms/views/edit.ejs', {
                page_name: 'contact-cms-management',
                page_title: 'Edit Contact Us CMS',
                user: req.user,
                response: getcontactUsCmsData
            });
        } catch (e) {
            return res.status(500).send({ message: e.message });
        }
    };




    /* @Method: update
    // @Description: Contact Us CMS update action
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

            let homeSeoUpdate = await homeRepo.updateById(req.body, homeSeoId)
            if (homeSeoUpdate && homeSeoUpdate._id) {
                req.flash('success', "Contact Us Cms Updated Successfully");
            } else {
                req.flash('error', "Failed to update Contact Us Cms!");
            }
            res.redirect(namedRouter.urlFor('home-seo.edit'));
        } catch (e) {
            return res.status(500).send({ message: e.message });
        }
    };


}

module.exports = new ContactUsCmsController();