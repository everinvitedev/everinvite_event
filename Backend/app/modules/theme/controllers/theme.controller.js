const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const themeRepoObj = require("../repositories/theme.repository");
const categoryRepoObj = require("../../category/repositories/category.repository");
const mongoose = require("mongoose");
const slug = require('slugify');
class themeController {
  constructor() { }

  /* @Method: list
  // @Description: View for all the theme from DB
  */

  async list(req, res) {
    try {
      let status = '';
      if (req.query.status) {
        status = req.query.status;
      }
      res.render("theme/views/list.ejs", {
        page_name: "theme-management",
        page_title: "Theme List",
        user: req.user,
        status: status
      });
    } catch (e) {
      return res.status(500).send({
        message: e.message,
      });
    }
  }

  /*
  // @Method: create
  // @Description:  theme create page
  */

  async create(req, res) {
    try {
      let getAllCategory = await categoryRepoObj.getAllByField({ isDeleted: false, "status": "Active" });
      res.render("theme/views/add.ejs", {
        page_name: "theme-management",
        page_title: "Theme Add",
        user: req.user,
        response: getAllCategory
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("theme.list"));
    }
  }

  /*
  // @Method: insert
  // @Description:  Insert theme into DB
  */
  async insert(req, res) {
    try {
      req.body.title = req.body.title.trim();
      if (
        !_.has(req.body, "title") ||
        (_.has(req.body, "title") &&
          (_.isNull(req.body.title) ||
            _.isEmpty(req.body.title) ||
            req.body.title.trim() == ""))
      ) {
        req.flash("error", "Title is required.");
        res.redirect(namedRouter.urlFor("theme.create"));
        return;
      }
      const themeInfo = await themeRepoObj.getByField({
        title: { $regex: `^${req.body.title}$`, $options: 'i' },
        isDeleted: false,
      });

      if (_.isNull(themeInfo)) {
        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            req.body[file.fieldname] = file.filename;
          });
        }
        const slug_data = slug(req.body.title.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
        req.body.slug = slug_data;
        let savetheme = await themeRepoObj.save(req.body);
        if (!_.isEmpty(savetheme)) {
          req.flash("success", "Theme added successfully.");
          res.redirect(namedRouter.urlFor("theme.list"));
        } else {
          req.flash("error", "Theme not added successfully.");
          res.redirect(namedRouter.urlFor("theme.create"));
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(namedRouter.urlFor("theme.create"));
      }
    } catch (e) {
      req.flash("error", e);
      res.redirect(namedRouter.urlFor("theme.create"));
    }
  }

  /* @Method: update
  // @Description: theme update action
  */
  async update(req, res) {
    try {
      const themeId = new mongoose.Types.ObjectId(req.body.id);
      req.body.title = req.body.title.trim();
      if (
        !_.has(req.body, "title") ||
        (_.has(req.body, "title") &&
          (_.isNull(req.body.title) ||
            _.isEmpty(req.body.title) ||
            req.body.title.trim() == ""))
      ) {
        req.flash("error", "Title is required.");
        res.redirect(
          namedRouter.urlFor("theme.edit", {
            id: themeId,
          })
        );
        return;
      }
      const themeInfo = await themeRepoObj.getByField({
        title: { $regex: `^${req.body.title}$`, $options: 'i' },
        isDeleted: false,
        _id: { $ne: themeId },
      });
      if (_.isNull(themeInfo)) {
        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            req.body[file.fieldname] = file.filename;
          });
        }
        let themeUpdate = await themeRepoObj.updateById(
          themeId,
          req.body
        );
        if (themeUpdate) {
          req.flash("success", "Theme updated successfully");
          res.redirect(namedRouter.urlFor("theme.list"));
        } else {
          res.redirect(
            namedRouter.urlFor("theme.edit", {
              id: themeId,
            })
          );
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(
          namedRouter.urlFor("theme.edit", {
            id: themeId,
          })
        );
      }
    } catch (e) {
      const themeId = req.body.id;
      req.flash("error", e.message);
      res.redirect(
        namedRouter.urlFor("theme.edit", {
          id: themeId,
        })
      );
    }
  }

  /* @Method: getAll
  // @Description: To get all the theme from DB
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

      let record = await themeRepoObj.getAll(req);
      let data = {
        recordsTotal: record.total,
        recordsFiltered: record.total,
        data: record.docs,
      };

      return { status: 200, data: data, message: `Data fetched successfully.` };
    } catch (e) {
      return { status: 500, data: [], message: e.message };
    }
  }

  /*
  // @Method: edit
  // @Description:  theme edit page
  */

  async edit(req, res) {
    try {
      let themeInfo = await themeRepoObj.getById(req.params.id);
      let getAllCategory = await categoryRepoObj.getAllByField({ isDeleted: false, "status": "Active" });
      if (!_.isEmpty(themeInfo)) {
        res.render("theme/views/edit.ejs", {
          page_name: "theme-management",
          page_title: "Theme Edit",
          user: req.user,
          response: themeInfo,
          category: getAllCategory
        });
      } else {
        req.flash("error", "Sorry, record not found!");
        res.redirect(namedRouter.urlFor("theme.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("theme.list"));
    }
  }

  /* @Method: delete
  // @Description: theme delete action
  */
  async delete(req, res) {
    try {
      let themeDelete = await themeRepoObj.updateById(req.params.id, {
        isDeleted: true,
      });
      req.flash("success", "Theme removed successfully");
      res.redirect(namedRouter.urlFor("theme.list"));
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("theme.list"));
    }
  }

  /*
  // @Method: statusChange
  // @Description: theme status change action
  */
  async statusChange(req, res) {
    try {
      let themeInfo = await themeRepoObj.getById(req.params.id);

      if (!_.isEmpty(themeInfo)) {
        let themeStatus =
          themeInfo.status == "Active" ? "Inactive" : "Active";
        let themeUpdate = themeRepoObj.updateById(req.params.id, {
          status: themeStatus,
        });

        req.flash("success", "Theme status has changed successfully");
        res.redirect(namedRouter.urlFor("theme.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("theme.list"));
    }
  }
}

module.exports = new themeController();
