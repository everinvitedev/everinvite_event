const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const mongoose = require("mongoose");
const envelopeRepo = require("envelope/repositories/envelope.repository.js");



class EnvelopeController {
    constructor() { }


    /* @Method: list
    // @Description: View for all the envelopes from DB
    */
    async list(req, res) {
        try {
            let status = '';
            if (req.query.status) {
                status = req.query.status;
            }

            res.render("envelope/views/list.ejs", {
                page_name: "envelope-management",
                page_title: "Envelopes List",
                user: req.user,
                status
            });
        } catch (e) {
            return res.status(500).send({ message: e.message });
        }
    };




    /*
    // @Method: create
    // @Description: Envelope create page
    */
    async create(req, res) {
        try {
            res.render("envelope/views/add.ejs", {
                page_name: "envelope-management",
                page_title: "Envelope Add",
                user: req.user
            });
        } catch (e) {
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor("envelope.list"));
        }
    };



    /*
    // @Method: insert
    // @Description:  Insert envelope into DB
    */
    async insert(req, res) {
        try {
            req.body.added_by_user_id = mongoose.Types.ObjectId(req.user._id);

            if (req.files && req.files.length) {
                req.files.forEach((file) => {
                    req.body[file.fieldname] = file.filename;
                });
            }
            let savebrand = await envelopeRepo.save(req.body);
            if (!_.isEmpty(savebrand)) {
                req.flash("success", "Envelope added successfully.");
                res.redirect(namedRouter.urlFor("envelope.list"));
            } else {
                req.flash("error", "Unable to add Envelope at this moment!");
                res.redirect(namedRouter.urlFor("envelope.create"));
            }
        } catch (e) {
            req.flash("error", e);
            res.redirect(namedRouter.urlFor("envelope.create"));
        }
    };





    /* @Method: update
    // @Description: Envelope update action
    */
    async update(req, res) {
        try {
            const sealId = new mongoose.Types.ObjectId(req.body.id);
            if (req.files && req.files.length) {
                req.files.forEach((file) => {
                    req.body[file.fieldname] = file.filename;
                });
            }


            let sealUpdate = await envelopeRepo.updateById(req.body, sealId);
            if (sealUpdate) {
                req.flash("success", "Envelope updated successfully");
                res.redirect(namedRouter.urlFor("envelope.list"));
            } else {
                res.redirect(namedRouter.urlFor("envelope.edit", { id: sealId }));
            }
        } catch (e) {
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor("envelope.edit", { id: req.body.id }));
        }
    };




    /* @Method: getAll
    // @Description: To get all the envelopes from DB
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

            let record = await envelopeRepo.getAll(req);
            let data = {
                recordsTotal: record.total,
                recordsFiltered: record.total,
                data: record.docs,
            };

            return { status: 200, data: data, message: `Data fetched successfully.` };
        } catch (e) {
            return { status: 500, data: [], message: e.message };
        }
    };




    /*
    // @Method: edit
    // @Description: Envelope edit page
    */
    async edit(req, res) {
        try {
            let stickerInfo = await envelopeRepo.getById(mongoose.Types.ObjectId(req.params.id));

            if (!_.isEmpty(stickerInfo)) {
                res.render("envelope/views/edit.ejs", {
                    page_name: "envelope-management",
                    page_title: "Envelope Edit",
                    user: req.user,
                    response: stickerInfo
                });
            } else {
                req.flash("error", "Sorry, record not found!");
                res.redirect(namedRouter.urlFor("envelope.list"));
            }
        } catch (e) {
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor("envelope.list"));
        }
    };




    /* @Method: delete
    // @Description: Envelope delete action
    */
    async delete(req, res) {
        try {
            let sealDelete = await envelopeRepo.delete(mongoose.Types.ObjectId(req.params.id));

            req.flash("success", "Envelope removed successfully");
            res.redirect(namedRouter.urlFor("envelope.list"));
        } catch (e) {
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor("envelope.list"));
        }
    };




    /*
    // @Method: statusChange
    // @Description: Envelope status change action
    */
    async statusChange(req, res) {
        try {
            let sealInfo = await envelopeRepo.getById(req.params.id);

            if (!_.isEmpty(sealInfo)) {
                let sealStatus = sealInfo.status == "Active" ? "Inactive" : "Active";
                
                let sealUpdate = await envelopeRepo.updateById({ 'status': sealStatus }, mongoose.Types.ObjectId(req.params.id));

                req.flash("success", "Envelope status has changed successfully");
                res.redirect(namedRouter.urlFor("envelope.list"));
            }
        } catch (e) {
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor("envelope.list"));
        }
    }
}

module.exports = new EnvelopeController();
