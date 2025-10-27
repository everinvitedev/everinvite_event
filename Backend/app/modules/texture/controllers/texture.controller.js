const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const mongoose = require("mongoose");
const textureRepo = require("texture/repositories/texture.repository.js");
const userRepo = require('../../user/repositories/user.repository');


class TextureController {
    constructor() { }

    /* @Method: list
    // @Description: View for all the textures from DB
    */
    async list(req, res) {
        try {
            let status = '';
            if (req.query.status) {
              status = req.query.status;
            }
            let addedByUsers = await userRepo.getAddedByUsers();
            res.render("texture/views/list.ejs", {
                page_name: "texture-management",
                page_title: "Textures List",
                user: req.user,
                addedByUsers: addedByUsers,
                status: status
            });
        } catch (e) {
            return res.status(500).send({ message: e.message });
        }
    };



    /*
    // @Method: create
    // @Description: Texture create page
    */
    async create(req, res) {
        try {
            res.render("texture/views/add.ejs", {
                page_name: "texture-management",
                page_title: "Texture Add",
                user: req.user
            });
        } catch (e) {
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor("texture.list"));
        }
    };



    /*
    // @Method: insert
    // @Description:  Insert Texture into DB
    */
    async insert(req, res) {
        try {
            req.body.added_by_user_id = mongoose.Types.ObjectId(req.user._id);

            if (req.files && req.files.length) {
                req.files.forEach((file) => {
                    req.body[file.fieldname] = file.filename;
                });
            }
            let savebrand = await textureRepo.save(req.body);
            if (!_.isEmpty(savebrand)) {
                req.flash("success", "Texture added successfully.");
                res.redirect(namedRouter.urlFor("texture.list"));
            } else {
                req.flash("error", "Unable to add Texture at this moment!");
                res.redirect(namedRouter.urlFor("texture.create"));
            }
        } catch (e) {
            req.flash("error", e);
            res.redirect(namedRouter.urlFor("texture.create"));
        }
    };



    /* @Method: update
    // @Description: Texture update action
    */
    async update(req, res) {
        try {
            const sealId = new mongoose.Types.ObjectId(req.body.id);
            if (req.files && req.files.length) {
                req.files.forEach((file) => {
                    req.body[file.fieldname] = file.filename;
                });
            }
            let sealUpdate = await textureRepo.updateById(req.body, sealId);
            if (sealUpdate) {
                req.flash("success", "Texture updated successfully");
                res.redirect(namedRouter.urlFor("texture.list"));
            } else {
                res.redirect(namedRouter.urlFor("texture.edit", { id: sealId }));
            }
        } catch (e) {
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor("texture.edit", { id: req.body.id }));
        }
    };



    /* @Method: getAll
    // @Description: To get all the Textures from DB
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

            let record = await textureRepo.getAll(req);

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
    // @Description: Texture edit page
    */
    async edit(req, res) {
        try {
            let textureInfo = await textureRepo.getById(mongoose.Types.ObjectId(req.params.id));

            if (!_.isEmpty(textureInfo)) {
                res.render("texture/views/edit.ejs", {
                    page_name: "texture-management",
                    page_title: "Texture Edit",
                    user: req.user,
                    response: textureInfo
                });
            } else {
                req.flash("error", "Sorry, record not found!");
                res.redirect(namedRouter.urlFor("texture.list"));
            }
        } catch (e) {
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor("texture.list"));
        }
    };



    /* @Method: delete
    // @Description: Texture delete action
    */
    async delete(req, res) {
        try {
            let sealDelete = await textureRepo.updateById({ isDeleted: true }, mongoose.Types.ObjectId(req.params.id));

            req.flash("success", "Texture removed successfully");
            res.redirect(namedRouter.urlFor("texture.list"));
        } catch (e) {
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor("texture.list"));
        }
    };




    /*
    // @Method: statusChange
    // @Description: Texture status change action
    */
    async statusChange(req, res) {
        try {
            let sealInfo = await textureRepo.getById(req.params.id);

            if (!_.isEmpty(sealInfo)) {
                let sealStatus = sealInfo.status == "Active" ? "Inactive" : "Active";
                let sealUpdate = textureRepo.updateById({ 'status': sealStatus }, mongoose.Types.ObjectId(req.params.id));

                req.flash("success", "Texture status has changed successfully");
                res.redirect(namedRouter.urlFor("texture.list"));
            }
        } catch (e) {
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor("texture.list"));
        }
    }
    
}

module.exports = new TextureController();
