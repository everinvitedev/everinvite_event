const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const categoryRepoObj = require("../repositories/category.repository");
const mongoose = require("mongoose");
const slug = require('slugify');
class CategoryController {
  constructor() { }

  /* @Method: list
  // @Description: View for all the category from DB
  */

  async list(req, res) {
    try {
      let status = '';
      if (req.query.status) {
        status = req.query.status;
      }
      res.render("category/views/list.ejs", {
        page_name: "category-management",
        page_title: "Category List",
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
  // @Description:  category create page
  */

  async create(req, res) {
    try {
      res.render("category/views/add.ejs", {
        page_name: "category-management",
        page_title: "Category Add",
        user: req.user,
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("category.list"));
    }
  }

  /*
  // @Method: insert
  // @Description:  Insert category into DB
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
        res.redirect(namedRouter.urlFor("category.create"));
        return;
      }
      const categoryInfo = await categoryRepoObj.getByField({
        title: req.body.title,
        isDeleted: false,
      });

      if (_.isNull(categoryInfo)) {
        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            req.body[file.fieldname] = file.filename;
          });
        }
        const slug_data = slug(req.body.title.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
        req.body.slug = slug_data;
        const link = slug(req.body.title, { lower: true, replacement: '-' });
        req.body.link = link;

        if (req.body.seo_schema) {
          req.body.seo_schema = JSON.stringify(req.body.seo_schema, null, 2);
        }

        let saveCategory = await categoryRepoObj.save(req.body);
        if (!_.isEmpty(saveCategory)) {
          req.flash("success", "Category added successfully.");
          res.redirect(namedRouter.urlFor("category.list"));
        } else {
          req.flash("error", "Category not added successfully.");
          res.redirect(namedRouter.urlFor("category.create"));
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(namedRouter.urlFor("category.create"));
      }
    } catch (e) {
      req.flash("error", e);
      res.redirect(namedRouter.urlFor("category.create"));
    }
  }

  /* @Method: update
  // @Description: category update action
  */
  async update(req, res) {
    try {
      const categoryId = new mongoose.Types.ObjectId(req.body.id);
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
          namedRouter.urlFor("category.edit", {
            id: categoryId,
          })
        );
        return;
      }
      const categoryInfo = await categoryRepoObj.getByField({
        title: req.body.title,
        isDeleted: false,
        _id: { $ne: categoryId },
      });
      if (_.isNull(categoryInfo)) {
        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            req.body[file.fieldname] = file.filename;
          });
        }
        const slug_data = slug(req.body.title.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
        req.body.slug = slug_data;
        const link = slug(req.body.title, { lower: true, replacement: '-' });
        req.body.link = link;

        if (req.body.seo_schema) {
          req.body.seo_schema = JSON.stringify(req.body.seo_schema, null, 2);
        }

        let categoryUpdate = await categoryRepoObj.updateById(
          categoryId,
          req.body
        );
        if (categoryUpdate) {
          req.flash("success", "Category updated successfully");
          res.redirect(namedRouter.urlFor("category.list"));
        } else {
          res.redirect(
            namedRouter.urlFor("category.edit", {
              id: categoryId,
            })
          );
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(
          namedRouter.urlFor("category.edit", {
            id: categoryId,
          })
        );
      }
    } catch (e) {
      const categoryId = req.body.id;
      req.flash("error", e.message);
      res.redirect(
        namedRouter.urlFor("category.edit", {
          id: categoryId,
        })
      );
    }
  }

  /* @Method: getAll
  // @Description: To get all the category from DB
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

      let record = await categoryRepoObj.getAll(req);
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
  // @Description:  category edit page
  */

  async edit(req, res) {
    try {
      let categoyInfo = await categoryRepoObj.getById(req.params.id);
      if (!_.isEmpty(categoyInfo)) {
        res.render("category/views/edit.ejs", {
          page_name: "category-management",
          page_title: "Category Edit",
          user: req.user,
          response: categoyInfo,
        });
      } else {
        req.flash("error", "Sorry, record not found!");
        res.redirect(namedRouter.urlFor("category.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("category.list"));
    }
  }

  /* @Method: delete
  // @Description: category delete action
  */
  async delete(req, res) {
    try {
      let categoryDelete = await categoryRepoObj.updateById(req.params.id, {
        isDeleted: true,
      });
      req.flash("success", "Category removed successfully");
      res.redirect(namedRouter.urlFor("category.list"));
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("category.list"));
    }
  }

  /*
  // @Method: statusChange
  // @Description: category status change action
  */
  async statusChange(req, res) {
    try {
      let categoryInfo = await categoryRepoObj.getById(req.params.id);

      if (!_.isEmpty(categoryInfo)) {
        let categoryStatus =
          categoryInfo.status == "Active" ? "Inactive" : "Active";
        let categoryUpdate = categoryRepoObj.updateById(req.params.id, {
          status: categoryStatus,
        });

        req.flash("success", "Category status has changed successfully");
        res.redirect(namedRouter.urlFor("category.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("category.list"));
    }
  }
}

module.exports = new CategoryController();
