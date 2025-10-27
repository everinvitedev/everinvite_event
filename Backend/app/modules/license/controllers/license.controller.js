const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const licenseRepoObj = require("../repositories/license.repository");
const categoryRepoObj = require("../../category/repositories/category.repository");
const mongoose = require("mongoose");
const slug = require('slugify');
class LicenseController {
  constructor() { }

  /* @Method: list
  // @Description: View for all the license from DB
  */

  async list(req, res) {
    try {
      let status = '';
      if (req.query.status) {
        status = req.query.status;
      }
      res.render("license/views/list.ejs", {
        page_name: "license-management",
        page_title: "License List",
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
  // @Description:  license create page
  */

  async create(req, res) {
    try {
      let getAllCategory = await categoryRepoObj.getAllByField({ isDeleted: false, "status": "Active" });
      res.render("license/views/add.ejs", {
        page_name: "license-management",
        page_title: "License Add",
        user: req.user,
        response: getAllCategory
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("license.list"));
    }
  }

  /*
  // @Method: insert
  // @Description:  Insert license into DB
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
        res.redirect(namedRouter.urlFor("license.create"));
        return;
      }
      const colorInfo = await licenseRepoObj.getByField({
        title: req.body.title,
        isDeleted: false,
      });

      if (_.isNull(colorInfo)) {
        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            req.body[file.fieldname] = file.filename;
          });
        }
        const slug_data = slug(req.body.title.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
        req.body.slug = slug_data;
        let savecolor = await licenseRepoObj.save(req.body);
        if (!_.isEmpty(savecolor)) {
          req.flash("success", "License added successfully.");
          res.redirect(namedRouter.urlFor("license.list"));
        } else {
          req.flash("error", "License not added successfully.");
          res.redirect(namedRouter.urlFor("license.create"));
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(namedRouter.urlFor("license.create"));
      }
    } catch (e) {
      req.flash("error", e);
      res.redirect(namedRouter.urlFor("license.create"));
    }
  }

  /* @Method: update
  // @Description: license update action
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
          namedRouter.urlFor("license.edit", {
            id: colorId,
          })
        );
        return;
      }
      const colorInfo = await licenseRepoObj.getByField({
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
        let colorUpdate = await licenseRepoObj.updateById(
          colorId,
          req.body
        );
        if (colorUpdate) {
          req.flash("success", "License updated successfully");
          res.redirect(namedRouter.urlFor("license.list"));
        } else {
          res.redirect(
            namedRouter.urlFor("license.edit", {
              id: colorId,
            })
          );
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(
          namedRouter.urlFor("license.edit", {
            id: colorId,
          })
        );
      }
    } catch (e) {
      const colorId = req.body.id;
      req.flash("error", e.message);
      res.redirect(
        namedRouter.urlFor("license.edit", {
          id: colorId,
        })
      );
    }
  }

  /* @Method: getAll
  // @Description: To get all the license from DB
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

      let record = await licenseRepoObj.getAll(req);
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
  // @Description:  license edit page
  */

  async edit(req, res) {
    try {
      let colorInfo = await licenseRepoObj.getById(req.params.id);
      let getAllCategory = await categoryRepoObj.getAllByField({ isDeleted: false, "status": "Active" });
      if (!_.isEmpty(colorInfo)) {
        res.render("license/views/edit.ejs", {
          page_name: "license-management",
          page_title: "License Edit",
          user: req.user,
          response: colorInfo,
          category:getAllCategory
        });
      } else {
        req.flash("error", "Sorry, record not found!");
        res.redirect(namedRouter.urlFor("license.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("license.list"));
    }
  }

  /* @Method: delete
  // @Description: license delete action
  */
  async delete(req, res) {
    try {
      let colorDelete = await licenseRepoObj.updateById(req.params.id, {
        isDeleted: true,
      });
      req.flash("success", "license removed successfully");
      res.redirect(namedRouter.urlFor("license.list"));
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("license.list"));
    }
  }

  /*
  // @Method: statusChange
  // @Description: license status change action
  */
  async statusChange(req, res) {
    try {
      let colorInfo = await licenseRepoObj.getById(req.params.id);

      if (!_.isEmpty(colorInfo)) {
        let colorStatus =
          colorInfo.status == "Active" ? "Inactive" : "Active";
        let colorUpdate = licenseRepoObj.updateById(req.params.id, {
          status: colorStatus,
        });

        req.flash("success", "License status has changed successfully");
        res.redirect(namedRouter.urlFor("license.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("license.list"));
    }
  }
}

module.exports = new LicenseController();
