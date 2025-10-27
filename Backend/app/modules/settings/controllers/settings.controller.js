const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const settingsRepo = require('settings/repositories/settings.repository');
const tz = require('timezones-list');

class SettingsController {
    constructor() {
        this.availSetting();
    }

    /*  @Method: availSetting
        @Description: site setting schema create
    */
    async availSetting() {
        try {
            let settingsAvail = await settingsRepo.getByField({ isDeleted: false });
            if (!settingsAvail) {
                settingsRepo.save();
            }

            return true;
        } catch (e) {
            console.log(e);
            return false;
        }
    };

    /*  @Method: edit
        @Description: admin theme color schema edit view render
    */
    async edit(req, res) {
        try {
            let settingsAvail = await settingsRepo.getByField({ isDeleted: false });
            res.render('settings/views/edit.ejs', {
                page_name: 'settings-management',
                page_title: 'Edit Settings',
                time_zones: tz.default,
                user: req.user,
                response: settingsAvail
            });
        } catch (e) {
            console.log(e);
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor('user.dashboard'));
        }
    };

    /*  @Method: update
        @Description: admin theme color schema update
    */
    async update(req, res) {
        try {
            let settingsAvail = await settingsRepo.getByField({ isDeleted: false });
            if (settingsAvail) {
                if (req.files && req.files.length) {
                    for (let file of req.files) {
                        req.body[file.fieldname] = file.filename;
                    }
                }

                let update = await settingsRepo.updateById(req.body, settingsAvail._id);
                if (update && update._id) {
                    req.flash("success", "Site Settings Updated Successfully!");
                } else {
                    req.flash("error", "Something went wrong!");
                }
            } else {
                req.flash("error", "Something went wrong!");
            }

            res.redirect(namedRouter.urlFor("settings.edit"));
        } catch (e) {
            console.log(e);
            req.flash("error", e.message);
            res.redirect(namedRouter.urlFor('settings.edit'));
        }
    };
};

module.exports = new SettingsController();