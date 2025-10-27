const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const brandRepoObj = require("../repositories/brand.repository");
const categoryRepoObj = require("../../category/repositories/category.repository");
const mongoose = require("mongoose");
const slug = require('slugify');
class BrandController {
  constructor() { }

  /* @Method: list
  // @Description: View for all the brand from DB
  */

  async list(req, res) {
    try {
      let status = '';
      if (req.query.status) {
        status = req.query.status;
      }
      res.render("brand/views/list.ejs", {
        page_name: "brand-management",
        page_title: "Brand List",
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
  // @Description:  brand create page
  */

  async create(req, res) {
    try {
      let getAllCategory = await categoryRepoObj.getAllByField({ isDeleted: false, "status": "Active" });
      res.render("brand/views/add.ejs", {
        page_name: "brand-management",
        page_title: "Brand Add",
        user: req.user,
        response: getAllCategory
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("brand.list"));
    }
  }

  /*
  // @Method: insert
  // @Description:  Insert brand into DB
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
        res.redirect(namedRouter.urlFor("brand.create"));
        return;
      }
      const brandInfo = await brandRepoObj.getByField({
        title: { $regex: `^${req.body.title}$`, $options: 'i' },
        isDeleted: false,
      });

      if (_.isNull(brandInfo)) {
        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            req.body[file.fieldname] = file.filename;
          });
        }
        const slug_data = slug(req.body.title.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
        req.body.slug = slug_data;
        let savebrand = await brandRepoObj.save(req.body);
        if (!_.isEmpty(savebrand)) {
          req.flash("success", "brand added successfully.");
          res.redirect(namedRouter.urlFor("brand.list"));
        } else {
          req.flash("error", "brand not added successfully.");
          res.redirect(namedRouter.urlFor("brand.create"));
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(namedRouter.urlFor("brand.create"));
      }
    } catch (e) {
      req.flash("error", e);
      res.redirect(namedRouter.urlFor("brand.create"));
    }
  }

  /* @Method: update
  // @Description: brand update action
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
          namedRouter.urlFor("brand.edit", {
            id: brandId,
          })
        );
        return;
      }
      const brandInfo = await brandRepoObj.getByField({
        title: { $regex: `^${req.body.title}$`, $options: 'i' },
        isDeleted: false,
        _id: { $ne: brandId },
      });
      if (_.isNull(brandInfo)) {
        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            req.body[file.fieldname] = file.filename;
          });
        }
        let brandUpdate = await brandRepoObj.updateById(
          brandId,
          req.body
        );
        if (brandUpdate) {
          req.flash("success", "Brand updated successfully");
          res.redirect(namedRouter.urlFor("brand.list"));
        } else {
          res.redirect(
            namedRouter.urlFor("brand.edit", {
              id: brandId,
            })
          );
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(
          namedRouter.urlFor("brand.edit", {
            id: brandId,
          })
        );
      }
    } catch (e) {
      const brandId = req.body.id;
      req.flash("error", e.message);
      res.redirect(
        namedRouter.urlFor("brand.edit", {
          id: brandId,
        })
      );
    }
  }

  /* @Method: getAll
  // @Description: To get all the brand from DB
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

      let record = await brandRepoObj.getAll(req);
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
  // @Description:  brand edit page
  */

  async edit(req, res) {
    try {
      let brandInfo = await brandRepoObj.getById(req.params.id);
      let getAllCategory = await categoryRepoObj.getAllByField({ isDeleted: false, "status": "Active" });
      if (!_.isEmpty(brandInfo)) {
        res.render("brand/views/edit.ejs", {
          page_name: "brand-management",
          page_title: "Brand Edit",
          user: req.user,
          response: brandInfo,
          category: getAllCategory
        });
      } else {
        req.flash("error", "Sorry, record not found!");
        res.redirect(namedRouter.urlFor("brand.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("brand.list"));
    }
  }

  /* @Method: delete
  // @Description: brand delete action
  */
  async delete(req, res) {
    try {
      let brandDelete = await brandRepoObj.updateById(req.params.id, {
        isDeleted: true,
      });
      req.flash("success", "Brand removed successfully");
      res.redirect(namedRouter.urlFor("brand.list"));
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("brand.list"));
    }
  }

  /*
  // @Method: statusChange
  // @Description: brand status change action
  */
  async statusChange(req, res) {
    try {
      let brandInfo = await brandRepoObj.getById(req.params.id);

      if (!_.isEmpty(brandInfo)) {
        let brandStatus =
          brandInfo.status == "Active" ? "Inactive" : "Active";
        let brandUpdate = brandRepoObj.updateById(req.params.id, {
          status: brandStatus,
        });

        req.flash("success", "brand status has changed successfully");
        res.redirect(namedRouter.urlFor("brand.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("brand.list"));
    }
  }
}

module.exports = new BrandController();
