const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const settingRepo = require("../../settings/repositories/settings.repository.js");
const envelopeRepo = require("../../envelope/repositories/envelope.repository.js");
const brandRepo = require("../../brand/repositories/brand.repository.js");
const themeRepo = require("../../theme/repositories/theme.repository.js");
const showOnlyRepo = require("../../show_only/repositories/show_only.repository.js");
const templateRepoObj = require("../repositories/card_template_management.repository");
const categoryRepoObj = require('../../category/repositories/category.repository.js');
const subcategoryRepoObj = require('../../sub_category/repositories/sub_category.repository');
const backgroundRepo = require("../../background/repositories/background.repository.js");
const textureRepo = require("../../texture/repositories/texture.repository.js");
const mongoose = require("mongoose");
const slug = require('slugify');
class TemplateController {
  constructor() { }

  /* @Method: list
  // @Description: View for all the card-template from DB
  */

  async list(req, res) {
    try {
      let status = '';
      if (req.query.status) {
        status = req.query.status;
      }
      let categories = await categoryRepoObj.getAllByField({ 'status': 'Active', 'isDeleted': false });
     
      res.render("card_template_management/views/list.ejs", {
        page_name: "card-template-management",
        page_title: "Template List",
        user: req.user,
        categories: categories,
        status: status
      });
    } catch (e) {
      return res.status(500).send({ message: e.message });
    }
  }

  /*
  // @Method: create
  // @Description:  card-template create page
  */

  async create(req, res) {
    try {
      let allEnvelopes = await envelopeRepo.getAllByField({ "isDeleted": false, "status": "Active" });
      let allBackgrounds = await backgroundRepo.getAllByField({ "isDeleted": false, "status": "Active" });
      let allTextures = await textureRepo.getAllByField({ "isDeleted": false, "status": "Active" });
      let allBrands = await brandRepo.getAllByField({ "isDeleted": false, "status": "Active" });
      let allThemes = await themeRepo.getAllByField({ "isDeleted": false, "status": "Active" });
      let allShowOnlies = await showOnlyRepo.getAllByField({ "isDeleted": false, "status": "Active" });
      let allCategory = await categoryRepoObj.getAllByField({ "isDeleted": false, "status": "Active" });
      let allSubCategory = await subcategoryRepoObj.getAllByField({ "isDeleted": false, "status": "Active" });
      const colorMap = {
        '#DFDFDF': 'White',
        '#1EB2B2': 'Green',
        '#B04610': 'Red',
        '#C69210': 'Yellow',
      };


      res.render("card_template_management/views/add.ejs", {
        page_name: "card-template-management",
        page_title: "Template Add",
        user: req.user,
        allBrands: allBrands,
        allThemes: allThemes,
        allShowOnlies: allShowOnlies,
        allCategory: allCategory,
        subcategory: allSubCategory,
        allEnvelopes: allEnvelopes,
        allBackgrounds: allBackgrounds,
        allTextures: allTextures,
        colorMap: colorMap
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("card-template.list"));
    }
  }

  /*
  // @Method: insert
  // @Description:  Insert card template into DB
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
        res.redirect(namedRouter.urlFor("card-template.create"));
        return;
      }
      const templateInfo = await templateRepoObj.getByField({
        title: req.body.title,
        isDeleted: false,
      });

      if (_.isNull(templateInfo)) {

        req.body.category_id = req.body.category_id.split('/')[0];

        let category = await categoryRepoObj.getById(mongoose.Types.ObjectId(req.body.category_id));
        if (category.slug === "upload-your-own") {
          req.body.upload_type = "image";
        }


        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            if (file.fieldname === 'image') {
              req.body.file = file.filename;
            } else if (file.fieldname === 'video') {
              req.body.file = file.filename;
            } else if(file.fieldname === 'thumbnail_video'){
              req.body.thumbnail_image = file.filename;
            } else {
              req.body.thumbnail_image = file.filename;
            }
          });
        }

        const slug_data = slug(req.body.title.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
        req.body.slug = slug_data;
        req.body.isfeature = req.body?.isfeature === "on" ? true : false;


        if (req.body.type === "Invitation") {
          req.body.question_1 = "Want to add how many guest coming in the event question?";
          req.body.question_2 = "What kind of food do you wish ?";
          req.body.options_2 = ["Non-Vegetarian", "Vegetarian", "No Preference"];
        } else {
          req.body.question_1 = "";
          req.body.question_2 = "";
          req.body.options_2 = [];
        }


        if (req.body.variant === "Premium") {
          let settings = await settingRepo.getByField({ "isDeleted": false });

          req.body.price = settings ? parseInt(settings.premium_price) : 0;
        } else {
          req.body.price = 0;
        }

        req.body.texture_id = req.body.texture_id ? req.body.texture_id : null;
        
        let saveCardTemplate = await templateRepoObj.save(req.body);

        if (!_.isEmpty(saveCardTemplate)) {
          req.flash("success", "Template added successfully.");
          res.redirect(namedRouter.urlFor("card-template.list"));
        } else {
          req.flash("error", "Template not added successfully.");
          res.redirect(namedRouter.urlFor("card-template.create"));
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(namedRouter.urlFor("card-template.create"));
      }
    } catch (e) {
      req.flash("error", e);
      console.log("Error occurred:", JSON.stringify(e, null, 2));
      res.redirect(namedRouter.urlFor("card-template.create"));
    }
  }

  /* @Method: update
  // @Description: card-template update action
  */
  async update(req, res) {
    try {
      const cardtemplateId = new mongoose.Types.ObjectId(req.body.id);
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
          namedRouter.urlFor("card-template.edit", {
            id: cardtemplateId,
          })
        );
        return;
      }

      const templateInfo = await templateRepoObj.getByField({
        title: req.body.title,
        isDeleted: false,
        _id: { $ne: cardtemplateId },
      });
      if (_.isNull(templateInfo)) {

        req.body.category_id = req.body.category_id.split('/')[0];
        let category = await categoryRepoObj.getById(mongoose.Types.ObjectId(req.body.category_id));
        if (category.slug === "upload-your-own") {
          req.body.upload_type = "image";
        }

        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            if (file.fieldname === 'image') {
              req.body.file = file.filename;
            } else if (file.fieldname === 'video') {
              req.body.file = file.filename;
            } else {
              req.body.thumbnail_image = file.filename;
            }
          });
        }

        const slug_data = slug(req.body.title.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
        req.body.slug = slug_data;

        req.body.texture_id = req.body.texture_id ? req.body.texture_id : null;
        
        let templateUpdate = await templateRepoObj.updateById(req.body, cardtemplateId);

        if (!_.isEmpty(templateUpdate)) {
          req.flash("success", "Template updated successfully");
          res.redirect(namedRouter.urlFor("card-template.list"));
        } else {
          res.redirect(
            namedRouter.urlFor("card-template.edit", {
              id: cardtemplateId,
            })
          );
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(
          namedRouter.urlFor("card-template.edit", {
            id: cardtemplateId,
          })
        );
      }
    } catch (e) {
      console.log("Err while updating template --->", e);

      const cardtemplateId = req.body.id;
      req.flash("error", e.message);
      res.redirect(
        namedRouter.urlFor("card-template.edit", {
          id: cardtemplateId,
        })
      );
    }
  }

  /* @Method: getAll
  // @Description: To get all the card-template from DB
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
      
      let record = await templateRepoObj.getAll(req);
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
  // @Description:  card-template edit page
  */

  async edit(req, res) {
    try {
      let allEnvelopes = await envelopeRepo.getAllByField({ "isDeleted": false, "status": "Active" });
      let allBackgrounds = await backgroundRepo.getAllByField({ "isDeleted": false, "status": "Active" });
      let allTextures = await textureRepo.getAllByField({ "isDeleted": false, "status": "Active" });
      let allBrands = await brandRepo.getAllByField({ "isDeleted": false, "status": "Active" });
      let allThemes = await themeRepo.getAllByField({ "isDeleted": false, "status": "Active" });
      let allShowOnlies = await showOnlyRepo.getAllByField({ "isDeleted": false, "status": "Active" });
      let allCategory = await categoryRepoObj.getAllByField({ "isDeleted": false, "status": "Active" });
      let getallSubCategory = await subcategoryRepoObj.getAllByField({ "isDeleted": false, "status": "Active" });
      let templateInfo = await templateRepoObj.getById(req.params.id);
      const colorMap = {
        '#DFDFDF': 'White',
        '#1EB2B2': 'Green',
        '#B04610': 'Red',
        '#C69210': 'Yellow',
      };

      if (!_.isEmpty(templateInfo)) {
        res.render("card_template_management/views/edit.ejs", {
          page_name: "card-template-management",
          page_title: "Template Edit",
          user: req.user,
          response: templateInfo,
          allBrands: allBrands,
          allThemes: allThemes,
          allShowOnlies: allShowOnlies,
          allCategory: allCategory,
          subcategory: getallSubCategory,
          allEnvelopes: allEnvelopes,
          allBackgrounds: allBackgrounds,
          allTextures: allTextures,
          colorMap: colorMap
        });
      } else {
        req.flash("error", "Sorry, record not found!");
        res.redirect(namedRouter.urlFor("card-template.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("card-template.list"));
    }
  }

  /* @Method: delete
  // @Description: card-template delete action
  */
  async delete(req, res) {
    try {
      let templateDelete = await templateRepoObj.updateById({ isDeleted: true }, req.params.id);

      req.flash("success", "Template removed successfully");
      res.redirect(namedRouter.urlFor("card-template.list"));
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("card-template.list"));
    }
  }

  /*
  // @Method: statusChange
  // @Description: card-template status change action
  */
  async statusChange(req, res) {
    try {
      let templateInfo = await templateRepoObj.getById(req.params.id);

      if (!_.isEmpty(templateInfo)) {
        let templateStatus =
          templateInfo.status == "Active" ? "Inactive" : "Active";
        let templateUpdate = templateRepoObj.updateById({ 'status': templateStatus }, mongoose.Types.ObjectId(req.params.id));

        req.flash("success", "Template status has changed successfully");
        res.redirect(namedRouter.urlFor("card-template.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("card-template.list"));
    }
  }
}

module.exports = new TemplateController();
