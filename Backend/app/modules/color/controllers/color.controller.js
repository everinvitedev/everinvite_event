const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const colorRepoObj = require("../repositories/color.repository");
const categoryRepoObj = require("../../category/repositories/category.repository");
const mongoose = require("mongoose");
const slug = require('slugify');
class ColorController {
  constructor() { }

  /* @Method: list
  // @Description: View for all the color from DB
  */

  async list(req, res) {
    try {
      let status = '';
      if (req.query.status) {
        status = req.query.status;
      }
      res.render("color/views/list.ejs", {
        page_name: "color-management",
        page_title: "Color List",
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
  // @Description:  color create page
  */

  async create(req, res) {
    try {
      let getAllCategory = await categoryRepoObj.getAllByField({ isDeleted: false, "status": "Active" });
      res.render("color/views/add.ejs", {
        page_name: "color-management",
        page_title: "Color Add",
        user: req.user,
        response: getAllCategory
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("color.list"));
    }
  }

  /*
  // @Method: insert
  // @Description:  Insert color into DB
  */
  async insert(req, res) {
    try {
      req.body.hexcode = req.body.hexcode.trim();
      if (
        !_.has(req.body, "hexcode") ||
        (_.has(req.body, "hexcode") &&
          (_.isNull(req.body.hexcode) ||
            _.isEmpty(req.body.hexcode) ||
            req.body.hexcode.trim() == ""))
      ) {
        req.flash("error", "Title is required.");
        res.redirect(namedRouter.urlFor("color.create"));
        return;
      }
      const colorInfo = await colorRepoObj.getByField({
        hexcode: req.body.hexcode,
        isDeleted: false,
      });

      if (_.isNull(colorInfo)) {
        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            req.body[file.fieldname] = file.filename;
          });
        }
        const slug_data = slug(req.body.hexcode.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
        req.body.slug = slug_data;
        let savecolor = await colorRepoObj.save(req.body);
        if (!_.isEmpty(savecolor)) {
          req.flash("success", "Color added successfully.");
          res.redirect(namedRouter.urlFor("color.list"));
        } else {
          req.flash("error", "Color not added successfully.");
          res.redirect(namedRouter.urlFor("color.create"));
        }
      } else {
        req.flash("error", "Entered hexcode is taken try another one ");
        res.redirect(namedRouter.urlFor("color.create"));
      }
    } catch (e) {
      req.flash("error", e);
      res.redirect(namedRouter.urlFor("color.create"));
    }
  }

  /* @Method: update
  // @Description: color update action
  */
  async update(req, res) {
    try {
      const colorId = new mongoose.Types.ObjectId(req.body.id);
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
          namedRouter.urlFor("color.edit", {
            id: colorId,
          })
        );
        return;
      }
      const colorInfo = await colorRepoObj.getByField({
        title: req.body.title,
        isDeleted: false,
        _id: { $ne: colorId },
      });
      if (_.isNull(colorInfo)) {
        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            req.body[file.fieldname] = file.filename;
          });
        }
        const slug_data = slug(req.body.title.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
        req.body.slug = slug_data;
        let colorUpdate = await colorRepoObj.updateById(
          colorId,
          req.body
        );
        if (colorUpdate) {
          req.flash("success", "Color updated successfully");
          res.redirect(namedRouter.urlFor("color.list"));
        } else {
          res.redirect(
            namedRouter.urlFor("color.edit", {
              id: colorId,
            })
          );
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(
          namedRouter.urlFor("color.edit", {
            id: colorId,
          })
        );
      }
    } catch (e) {
      const colorId = req.body.id;
      req.flash("error", e.message);
      res.redirect(
        namedRouter.urlFor("color.edit", {
          id: colorId,
        })
      );
    }
  }

  /* @Method: getAll
  // @Description: To get all the color from DB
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

      let record = await colorRepoObj.getAll(req);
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
  // @Description:  color edit page
  */

  async edit(req, res) {
    try {
      let colorInfo = await colorRepoObj.getById(req.params.id);
      let getAllCategory = await categoryRepoObj.getAllByField({ isDeleted: false, "status": "Active" });
      if (!_.isEmpty(colorInfo)) {
        res.render("color/views/edit.ejs", {
          page_name: "color-management",
          page_title: "Color Edit",
          user: req.user,
          response: colorInfo,
          category:getAllCategory
        });
      } else {
        req.flash("error", "Sorry, record not found!");
        res.redirect(namedRouter.urlFor("color.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("color.list"));
    }
  }

  /* @Method: delete
  // @Description: color delete action
  */
  async delete(req, res) {
    try {
      let colorDelete = await colorRepoObj.updateById(req.params.id, {
        isDeleted: true,
      });
      req.flash("success", "color removed successfully");
      res.redirect(namedRouter.urlFor("color.list"));
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("color.list"));
    }
  }

  /*
  // @Method: statusChange
  // @Description: color status change action
  */
  async statusChange(req, res) {
    try {
      let colorInfo = await colorRepoObj.getById(req.params.id);

      if (!_.isEmpty(colorInfo)) {
        let colorStatus =
          colorInfo.status == "Active" ? "Inactive" : "Active";
        let colorUpdate = colorRepoObj.updateById(req.params.id, {
          status: colorStatus,
        });

        req.flash("success", "color status has changed successfully");
        res.redirect(namedRouter.urlFor("color.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("color.list"));
    }
  }
}

module.exports = new ColorController();
