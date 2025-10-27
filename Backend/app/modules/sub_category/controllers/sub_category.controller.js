const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const categoryRepoObj = require("../../category/repositories/category.repository");
const subCategoryRepoObj = require("../repositories/sub_category.repository");
const mongoose = require("mongoose");
const slug = require('slugify');
class SubCategoryController {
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
      let all_category_data = await categoryRepoObj.getAllByField({ "status": "Active", "isDeleted": false });
      res.render("sub_category/views/list.ejs", {
        page_name: "sub-category-management",
        page_title: "Sub Category List",
        user: req.user,
        categories: all_category_data,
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
      let all_category_data = await categoryRepoObj.getAllByField({ "status": "Active", "isDeleted": false });
      res.render("sub_category/views/add.ejs", {
        page_name: "sub-category-management",
        page_title: "Sub Category Add",
        user: req.user,
        categories: all_category_data
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("sub_category.list"));
    }
  }

  /*
  // @Method: insert
  // @Description:  Insert category into DB
  */
  async insert(req, res) {
    try {
      req.body.title = req.body.title.trim();
      req.body.amazonurl = req.body.amazonurl.trim();
      req.body.walmarturl = req.body.walmarturl.trim();
      if (
        !_.has(req.body, "title") ||
        (_.has(req.body, "title") &&
          (_.isNull(req.body.title) ||
            _.isEmpty(req.body.title) ||
            req.body.title.trim() == ""))
      ) {
        req.flash("error", "Title is required.");
        res.redirect(namedRouter.urlFor("sub_category.create"));
        return;
      }
      const subCategoryInfo = await subCategoryRepoObj.getByField({
        category_id: new mongoose.Types.ObjectId(req.body.category_id),
        title: req.body.title,
        amazonurl:req.body.amazonurl,
        walmarturl:req.body.walmarturl,
        isDeleted: false,
      });

      if (_.isNull(subCategoryInfo)) {
        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            req.body[file.fieldname] = file.filename;
          });
        }
        const slug_data = slug(req.body.title.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
        req.body.slug = slug_data;
        let saveCategory = await subCategoryRepoObj.save(req.body);
        if (!_.isEmpty(saveCategory)) {
          req.flash("success", "Sub category added successfully.");
          res.redirect(namedRouter.urlFor("sub_category.list"));
        } else {
          req.flash("error", "Sub category not added successfully.");
          res.redirect(namedRouter.urlFor("sub_category.create"));
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(namedRouter.urlFor("sub_category.create"));
      }
    } catch (e) {
      req.flash("error", e);
      res.redirect(namedRouter.urlFor("sub_category.create"));
    }
  }

  /* @Method: update
  // @Description: category update action
  */
  async update(req, res) {
    try {

      const categoryId = new mongoose.Types.ObjectId(req.body.id);
      req.body.title = req.body.title.trim();
      if (!_.has(req.body, "category_id") || (_.has(req.body, "category_id") && (_.isNull(req.body.category_id) || _.isEmpty(req.body.category_id) || req.body.category_id.trim() == ""))) {
        req.flash("error", "Category is required.");
        res.redirect(
          namedRouter.urlFor("sub_category.edit", {
            id: categoryId,
          })
        );
        return;
      } else if (!_.has(req.body, "title") || (_.has(req.body, "title") && (_.isNull(req.body.title) || _.isEmpty(req.body.title) || req.body.title.trim() == ""))) {
        req.flash("error", "Title is required.");
        res.redirect(
          namedRouter.urlFor("sub_category.edit", {
            id: categoryId,
          })
        );
        return;
      }
      const categoryInfo = await subCategoryRepoObj.getByField({
        title: req.body.title,
        amazonurl:req.body.amazonurl,
        walmarturl:req.body.walmarturl,
        isDeleted: false,
        _id: { $ne: categoryId },
      });
      if (_.isNull(categoryInfo)) {
        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            req.body[file.fieldname] = file.filename;
          });
        }

        let subCategoryUpdate = await subCategoryRepoObj.updateById(
          categoryId,
          req.body
        );
        if (subCategoryUpdate) {
          req.flash("success", "Sub category updated successfully");
          res.redirect(namedRouter.urlFor("sub_category.list"));
        } else {
          res.redirect(
            namedRouter.urlFor("sub_category.edit", {
              id: categoryId,
            })
          );
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(
          namedRouter.urlFor("sub_category.edit", {
            id: categoryId,
          })
        );
      }
    } catch (e) {
      const categoryId = req.body.id;
      req.flash("error", e.message);
      res.redirect(
        namedRouter.urlFor("sub_category.edit", {
          id: categoryId,
        })
      );
    }
  }

  /* @Method: getAll
  // @Description: To get all the sub category from DB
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

      let record = await subCategoryRepoObj.getAll(req);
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
      let all_category_data = await categoryRepoObj.getAllByField({ "status": "Active", "isDeleted": false })
      let subCategoyInfo = await subCategoryRepoObj.getById(req.params.id);
      if (!_.isEmpty(subCategoyInfo)) {
        res.render("sub_category/views/edit.ejs", {
          page_name: "sub-category-management",
          page_title: "Sub Category Edit",
          user: req.user,
          response: subCategoyInfo,
          categories: all_category_data
        });
      } else {
        req.flash("error", "Sorry, record not found!");
        res.redirect(namedRouter.urlFor("sub_category.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("sub_category.list"));
    }
  }

  /* @Method: delete
  // @Description: sub category delete action
  */
  async delete(req, res) {
    try {
      await subCategoryRepoObj.updateById(req.params.id, {
        isDeleted: true,
      });
      req.flash("success", "Sub category removed successfully");
      res.redirect(namedRouter.urlFor("sub_category.list"));
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("sub_category.list"));
    }
  }

  /*
  // @Method: statusChange
  // @Description: sub category status change action
  */
  async statusChange(req, res) {
    try {
      let subCategoryInfo = await subCategoryRepoObj.getById(req.params.id);

      if (!_.isEmpty(subCategoryInfo)) {
        let subCategoryStatus =
          subCategoryInfo.status == "Active" ? "Inactive" : "Active";
        await subCategoryRepoObj.updateById(req.params.id, {
          status: subCategoryStatus,
        });

        req.flash("success", "Sub category status has changed successfully");
        res.redirect(namedRouter.urlFor("sub_category.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("sub_category.list"));
    }
  };



  /* @Method: listUnderCategory
  // @Description: List of sub categories under a sub category for Ajax
  */
  async listUnderCategory(req, res) {
    try {
      let categoryId = req.params.category_id;
      let allSubCategories = await subCategoryRepoObj.getAllByField({ 'category_id': mongoose.Types.ObjectId(categoryId), 'status': 'Active', 'isDeleted': false });
      
      return res.status(200).send({ data: allSubCategories });
    } catch (e) {
      return res.status(500).send({ message: e.message });
    }
  };

}

module.exports = new SubCategoryController();
