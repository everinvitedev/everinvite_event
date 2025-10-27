const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const mongoose = require("mongoose");
const backgroundRepo = require("background/repositories/background.repository.js");


class BackgroundController {
    constructor() { }

    /* @Method: list
    // @Description: View for all the backgrounds from DB
    */

    async list(req, res) {
        try {
            let status = '';
            if (req.query.status) {
              status = req.query.status;
            }
            res.render("background/views/list.ejs", {
                page_name: "background-management",
                page_title: "Card Backgrounds List",
                user: req.user,
                status: status
            });
        } catch (e) {
            return res.status(500).send({ message: e.message });
        }
    };



    /*
    // @Method: create
    // @Description: Background create page
    */

    async create(req, res) {
        try {
            res.render("background/views/add.ejs", {
                page_name: "background-management",
                page_title: "Add Card Background",
                user: req.user
            });
        } catch (e) {
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor("background.list"));
        }
    };



    /*
    // @Method: insert
    // @Description:  Insert Background into DB
    */
    async insert(req, res) {
        try {
            req.body.added_by_user_id = mongoose.Types.ObjectId(req.user._id);

            let savebrand = await backgroundRepo.save(req.body);
            if (!_.isEmpty(savebrand)) {
                req.flash("success", "Background added successfully.");
                res.redirect(namedRouter.urlFor("background.list"));
            } else {
                req.flash("error", "Unable to add background at this moment!");
                res.redirect(namedRouter.urlFor("background.create"));
            }
        } catch (e) {
            req.flash("error", e);
            res.redirect(namedRouter.urlFor("background.create"));
        }
    };



    /* @Method: update
    // @Description: Background update action
    */
    async update(req, res) {
        try {
            const sealId = new mongoose.Types.ObjectId(req.body.id);

            let sealUpdate = await backgroundRepo.updateById(sealId, req.body);
            if (sealUpdate) {
                req.flash("success", "Background updated successfully");
                res.redirect(namedRouter.urlFor("background.list"));
            } else {
                res.redirect(namedRouter.urlFor("background.edit", { id: sealId }));
            }
        } catch (e) {
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor("background.edit", { id: req.body.id }));
        }
    };



    /* @Method: getAll
    // @Description: To get all the background from DB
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

            let record = await backgroundRepo.getAll(req);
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
    // @Description: Background edit page
    */
    async edit(req, res) {
        try {
            let stampInfo = await backgroundRepo.getById(mongoose.Types.ObjectId(req.params.id));

            if (!_.isEmpty(stampInfo)) {

                res.render("background/views/edit.ejs", {
                    page_name: "background-management",
                    page_title: "Edit Card Background",
                    user: req.user,
                    response: stampInfo
                });
            } else {
                req.flash("error", "Sorry, record not found!");
                res.redirect(namedRouter.urlFor("background.list"));
            }
        } catch (e) {
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor("background.list"));
        }
    };



    /* @Method: delete
    // @Description: Background delete action
    */
    async delete(req, res) {
        try {
            let sealDelete = await backgroundRepo.delete(mongoose.Types.ObjectId(req.params.id));

            req.flash("success", "Background removed successfully");
            res.redirect(namedRouter.urlFor("background.list"));
        } catch (e) {
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor("background.list"));
        }
    };




    /*
    // @Method: statusChange
    // @Description: Background status change action
    */
    async statusChange(req, res) {
        try {
            let sealInfo = await backgroundRepo.getById(req.params.id);

            if (!_.isEmpty(sealInfo)) {
                let sealStatus = sealInfo.status == "Active" ? "Inactive" : "Active";
                let sealUpdate = stampRepo.updateById(req.params.id, { 'status': sealStatus });

                req.flash("success", "Background status has changed successfully");
                res.redirect(namedRouter.urlFor("background.list"));
            }
        } catch (e) {
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor("background.list"));
        }
    }
}

module.exports = new BackgroundController();
