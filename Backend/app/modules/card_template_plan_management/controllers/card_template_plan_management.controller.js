const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const templateplanRepoObj = require("../repositories/card_template_plan_management.repository");
const mongoose = require("mongoose");

class TemplatePlanController {
  constructor() { }

  /* @Method: list
  // @Description: View for all the card template plan from DB
  */

  async list(req, res) {
    try {
      res.render("card_template_plan_management/views/list.ejs", {
        page_name: "card-template-plan-management",
        page_title: "Template Plan List",
        user: req.user,
      });
    } catch (e) {
      return res.status(500).send({
        message: e.message,
      });
    }
  }

  /*
  // @Method: create
  // @Description:  card template plan create page
  */

  async create(req, res) {
    try {
      res.render("card_template_plan_management/views/add.ejs", {
        page_name: "card-template-plan-management",
        page_title: "Template Plan Add",
        user: req.user
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("card-template-plan.list"));
    }
  }

  /*
  // @Method: insert
  // @Description:  Insert card template plan into DB
  */
  async insert(req, res) {
    try {
      req.body.plan_name = req.body.plan_name.trim();
      if (
        !_.has(req.body, "plan_name") ||
        (_.has(req.body, "plan_name") &&
          (_.isNull(req.body.plan_name) ||
            _.isEmpty(req.body.plan_name) ||
            req.body.plan_name.trim() == ""))
      ) {
        req.flash("error", "Plan is required.");
        res.redirect(namedRouter.urlFor("card-template-plan.create"));
        return;
      }
      const templateInfo = await templateplanRepoObj.getByField({
        plan_name: req.body.plan_name,
        isDeleted: false,
      });

      if (_.isNull(templateInfo)) {
        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            req.body[file.fieldname] = file.filename;
          });
        }
        let saveCardTemplate = await templateplanRepoObj.save(req.body);

        if (!_.isEmpty(saveCardTemplate)) {
          req.flash("success", "Card template added successfully.");
          res.redirect(namedRouter.urlFor("card-template-plan.list"));
        } else {
          req.flash("error", "Card template not added successfully.");
          res.redirect(namedRouter.urlFor("card-template-plan.create"));
        }
      } else {
        req.flash("error", "Entered plan name is taken try another one ");
        res.redirect(namedRouter.urlFor("card-template-plan.create"));
      }
    } catch (e) {
      req.flash("error", e);
      res.redirect(namedRouter.urlFor("card-template-plan.create"));
    }
  }

  /* @Method: update
  // @Description:card template plan update action
  */
  async update(req, res) {
    try {
      const cardtemplateId = new mongoose.Types.ObjectId(req.body.id);
      req.body.plan_name = req.body.plan_name.trim();
      if (
        !_.has(req.body, "plan_name") ||
        (_.has(req.body, "plan_name") &&
          (_.isNull(req.body.plan_name) ||
            _.isEmpty(req.body.plan_name) ||
            req.body.plan_name.trim() == ""))
      ) {
        req.flash("error", "Plan name is required.");
        res.redirect(
          namedRouter.urlFor("card-template-plan.edit", {
            id: cardtemplateId,
          })
        );
        return;
      }
      const templateInfo = await templateplanRepoObj.getByField({
        plan_name: req.body.plan_name,
        isDeleted: false,
        _id: { $ne: cardtemplateId },
      });
      if (_.isNull(templateInfo)) {
        if (req.files && req.files.length) {
          req.files.forEach((file) => {
            req.body[file.fieldname] = file.filename;
          });
        }
        let templateUpdate = await templateplanRepoObj.updateById(
          cardtemplateId,
          req.body
        );
        if (templateUpdate) {
          req.flash("success", "Card template updated successfully");
          res.redirect(namedRouter.urlFor("card-template-plan.list"));
        } else {
          res.redirect(
            namedRouter.urlFor("card-template-plan.edit", {
              id: cardtemplateId,
            })
          );
        }
      } else {
        req.flash("error", "Entered plan name is taken try another one ");
        res.redirect(
          namedRouter.urlFor("card-template-plan.edit", {
            id: cardtemplateId,
          })
        );
      }
    } catch (e) {
      const cardtemplateId = req.body.id;
      req.flash("error", e.message);
      res.redirect(
        namedRouter.urlFor("card-template-plan.edit", {
          id: cardtemplateId,
        })
      );
    }
  }

  /* @Method: getAll
  // @Description: To get all the card template plan from DB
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

      let record = await templateplanRepoObj.getAll(req);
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
  // @Description:  card template plan edit page
  */

  async edit(req, res) {
    try {
      let templatePlanInfo = await templateplanRepoObj.getById(req.params.id);
      if (!_.isEmpty(templatePlanInfo)) {
        res.render("card_template_plan_management/views/edit.ejs", {
          page_name: "card-template-plan-management",
          page_title: "Template Plan Edit",
          user: req.user,
          response: templatePlanInfo
        });
      } else {
        req.flash("error", "Sorry, record not found!");
        res.redirect(namedRouter.urlFor("card-template-plan.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("card-template-plan.list"));
    }
  }

  /* @Method: delete
  // @Description: card-template-plan delete action
  */
  async delete(req, res) {
    try {
      let templateDelete = await templateplanRepoObj.updateById(req.params.id, {
        isDeleted: true,
      });
      req.flash("success", "Card template removed successfully");
      res.redirect(namedRouter.urlFor("card-template-plan.list"));
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("card-template-plan.list"));
    }
  }

  /*
  // @Method: statusChange
  // @Description: card-template-plan status change action
  */
  async statusChange(req, res) {
    try {
      let templateInfo = await templateplanRepoObj.getById(req.params.id);

      if (!_.isEmpty(templateInfo)) {
        let templateStatus =
          templateInfo.status == "Active" ? "Inactive" : "Active";
        let templateUpdate = templateplanRepoObj.updateById(req.params.id, {
          status: templateStatus,
        });

        req.flash("success", "Card template status has changed successfully");
        res.redirect(namedRouter.urlFor("card-template-plan.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("card-template-plan.list"));
    }
  }

  async calculatePrice(req, res) {
    try {
      const guestCount = parseInt(req.body.guest_limit, 10) || 0;
      const pricePerGuest = parseFloat(req.body.price_per_guest) || 0;

      const totalPrice = guestCount * pricePerGuest;

      res.json({ totalPrice: totalPrice.toFixed(2) });
    } catch (error) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("card-template-plan.list"));
    }
  }

}

module.exports = new TemplatePlanController();
