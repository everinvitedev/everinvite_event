const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const showonlyRepoObj = require("../repositories/show_only.repository");
const categoryRepoObj = require("../../category/repositories/category.repository");
const mongoose = require("mongoose");
const slug = require('slugify');
class BrandController {
  constructor() { }

  /* @Method: list
  // @Description: View for all the show-only from DB
  */

  async list(req, res) {
    try {
      let status = '';
      if (req.query.status) {
        status = req.query.status;
      }
      res.render("show_only/views/list.ejs", {
        page_name: "show-only-management",
        page_title: "Show Only List",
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
  // @Description:  show-only create page
  */

  async create(req, res) {
    try {
      let getAllCategory = await categoryRepoObj.getAllByField({ isDeleted: false, "status": "Active" });
      res.render("show_only/views/add.ejs", {
        page_name: "show-only-management",
        page_title: "Show Only Add",
        user: req.user,
        response: getAllCategory
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("show-only.list"));
    }
  }

  /*
  // @Method: insert
  // @Description:  Insert show only into DB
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
        res.redirect(namedRouter.urlFor("show-only.create"));
        return;
      }
      const showOnlyInfo = await showonlyRepoObj.getByField({
        title: { $regex: `^${req.body.title}$`, $options: 'i' },
        isDeleted: false,
      });

      if (_.isNull(showOnlyInfo)) {
        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            req.body[file.fieldname] = file.filename;
          });
        }
        const slug_data = slug(req.body.title.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
        req.body.slug = slug_data;
        let saveShowOnly = await showonlyRepoObj.save(req.body);
        if (!_.isEmpty(saveShowOnly)) {
          req.flash("success", "Show Only added successfully.");
          res.redirect(namedRouter.urlFor("show-only.list"));
        } else {
          req.flash("error", "Show Only not added successfully.");
          res.redirect(namedRouter.urlFor("show-only.create"));
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(namedRouter.urlFor("show-only.create"));
      }
    } catch (e) {
      req.flash("error", e);
      res.redirect(namedRouter.urlFor("show-only.create"));
    }
  }

  /* @Method: update
  // @Description: show-only update action
  */
  async update(req, res) {
    try {
      const brandId = new mongoose.Types.ObjectId(req.body.id);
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
          namedRouter.urlFor("show-only.edit", {
            id: brandId,
          })
        );
        return;
      }
      const showOnlyInfo = await showonlyRepoObj.getByField({
        title: { $regex: `^${req.body.title}$`, $options: 'i' },
        isDeleted: false,
        _id: { $ne: brandId },
      });
      if (_.isNull(showOnlyInfo)) {
        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            req.body[file.fieldname] = file.filename;
          });
        }
        let brandUpdate = await showonlyRepoObj.updateById(
          brandId,
          req.body
        );
        if (brandUpdate) {
          req.flash("success", "Show Only updated successfully");
          res.redirect(namedRouter.urlFor("show-only.list"));
        } else {
          res.redirect(
            namedRouter.urlFor("show-only.edit", {
              id: brandId,
            })
          );
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(
          namedRouter.urlFor("show-only.edit", {
            id: brandId,
          })
        );
      }
    } catch (e) {
      const brandId = req.body.id;
      req.flash("error", e.message);
      res.redirect(
        namedRouter.urlFor("show-only.edit", {
          id: brandId,
        })
      );
    }
  }

  /* @Method: getAll
  // @Description: To get all the show-only from DB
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

      let record = await showonlyRepoObj.getAll(req);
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
  // @Description:  show-only edit page
  */

  async edit(req, res) {
    try {
      let showOnlyInfo = await showonlyRepoObj.getById(req.params.id);
      let getAllCategory = await categoryRepoObj.getAllByField({ isDeleted: false, "status": "Active" });
      if (!_.isEmpty(showOnlyInfo)) {
        res.render("show_only/views/edit.ejs", {
          page_name: "show-only-management",
          page_title: "Show Only Edit",
          user: req.user,
          response: showOnlyInfo,
          category: getAllCategory
        });
      } else {
        req.flash("error", "Sorry, record not found!");
        res.redirect(namedRouter.urlFor("show-only.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("show-only.list"));
    }
  }

  /* @Method: delete
  // @Description: show-only delete action
  */
  async delete(req, res) {
    try {
      let brandDelete = await showonlyRepoObj.updateById(req.params.id, {
        isDeleted: true,
      });
      req.flash("success", "Show Only removed successfully");
      res.redirect(namedRouter.urlFor("show-only.list"));
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("show-only.list"));
    }
  }

  /*
  // @Method: statusChange
  // @Description: show-only status change action
  */
  async statusChange(req, res) {
    try {
      let showOnlyInfo = await showonlyRepoObj.getById(req.params.id);

      if (!_.isEmpty(showOnlyInfo)) {
        let brandStatus =
          showOnlyInfo.status == "Active" ? "Inactive" : "Active";
        let brandUpdate = showonlyRepoObj.updateById(req.params.id, {
          status: brandStatus,
        });

        req.flash("success", "Show Only status has changed successfully");
        res.redirect(namedRouter.urlFor("show-only.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("show-only.list"));
    }
  }
}

module.exports = new BrandController();
