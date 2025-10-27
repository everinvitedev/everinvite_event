const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const businessRepoObj = require("../repositories/b2b_partners.repository");
const mongoose = require("mongoose");
const slug = require('slugify');
const crypto = require('crypto');
const emailHelper = require("../../../helper/mailer");
const moment = require('moment');


class BusinessPartnersController {
  constructor() { }

  /* @Method: list
  // @Description: View for all the business partners from DB
  */

  async list(req, res) {
    try {
      res.render("b2b_partners/views/list.ejs", {
        page_name: "business-partners-management",
        page_title: "Business Partners",
        user: req.user,
      });
    } catch (e) {
      return res.status(500).send({ message: e.message });
    }
  }


  /* @Method: unapprovedList
  // @Description: View for all the unapproved business partners from DB
  */

  async unapprovedList(req, res) {
    try {
      res.render("b2b_partners/views/list_unapproved.ejs", {
        page_name: "business-partners-requests",
        page_title: "Business Partner Requests",
        user: req.user,
      });
    } catch (e) {
      return res.status(500).send({ message: e.message });
    }
  }



  /*
  // @Method: create
  // @Description:  business partners create page
  */

  async create(req, res) {
    try {
      res.render("b2b_partners/views/add.ejs", {
        page_name: "business-partners-management",
        page_title: "Business Partners Add",
        user: req.user,
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("business-partners.list"));
    }
  }

  /*
  // @Method: insert
  // @Description:  Insert business partners into DB
  */
  async insert(req, res) {
    try {
      req.body.name = req.body.name.trim();
      if (
        !_.has(req.body, "name") ||
        (_.has(req.body, "name") &&
          (_.isNull(req.body.name) ||
            _.isEmpty(req.body.name) ||
            req.body.name.trim() == ""))
      ) {
        req.flash("error", "Name is required.");
        res.redirect(namedRouter.urlFor("business-partners.create"));
        return;
      }
      const businessInfo = await businessRepoObj.getByField({
        name: req.body.name,
        isDeleted: false,
      });

      if (_.isNull(businessInfo)) {

        const uniqueToken = crypto.randomBytes(16).toString("hex");
        const slug_data = slug(req.body.name.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
        req.body.uniqueLink = `${process.env.WEB_FRONTEND_URL}`;
        req.body.slug = slug_data;
        req.body.status = "Inactive";

        let savePartner = await businessRepoObj.save(req.body);
        if (!_.isEmpty(savePartner)) {
          let emailData = { name: savePartner.name, email: savePartner.email, uniqueLink: savePartner.uniqueLink };

          let mail = await mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, savePartner.email, `Business Link || ${project_name}`, 'business-partners-unique-link', emailData);
          req.flash("success", "Business Partners added successfully.");
          res.redirect(namedRouter.urlFor("business-partners.list"));
        } else {
          req.flash("error", "Business Partners not added successfully.");
          res.redirect(namedRouter.urlFor("business-partners.create"));
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(namedRouter.urlFor("business-partners.create"));
      }
    } catch (e) {
      console.log("error---", e);
      req.flash("error", e);
      res.redirect(namedRouter.urlFor("business-partners.create"));
    }
  }

  /* @Method: update
  // @Description: business partners update action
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
          namedRouter.urlFor("business-partners.edit", {
            id: categoryId,
          })
        );
        return;
      }
      const categoryInfo = await businessRepoObj.getByField({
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
        let categoryUpdate = await businessRepoObj.updateById(
          categoryId,
          req.body
        );
        if (categoryUpdate) {
          req.flash("success", "Business Partners updated successfully");
          res.redirect(namedRouter.urlFor("business-partners.list"));
        } else {
          res.redirect(
            namedRouter.urlFor("business-partners.edit", {
              id: categoryId,
            })
          );
        }
      } else {
        req.flash("error", "Entered title is taken try another one ");
        res.redirect(
          namedRouter.urlFor("business-partners.edit", {
            id: categoryId,
          })
        );
      }
    } catch (e) {
      const categoryId = req.body.id;
      req.flash("error", e.message);
      res.redirect(
        namedRouter.urlFor("business-partners.edit", {
          id: categoryId,
        })
      );
    }
  }

  /* @Method: getAll
  // @Description: To get all the unapproved business partners from DB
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

      let status = 'Inactive';

      let record = await businessRepoObj.getAll(req, status);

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




  /* @Method: getAllApproved
  // @Description: To get all the approved business partners from DB
  */
  async getAllApproved(req, res) {
    try {
      let start = parseInt(req.body.start);
      let length = parseInt(req.body.length);
      let currentPage = 1;

      if (start > 0) {
        currentPage = parseInt((start + length) / length);
      }

      req.body.page = currentPage;

      let status = 'Active';
      let record = await businessRepoObj.getAll(req, status);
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
  // @Description:  business partners edit page
  */

  async edit(req, res) {
    try {
      let categoyInfo = await businessRepoObj.getById(req.params.id);
      if (!_.isEmpty(categoyInfo)) {
        res.render("business-partners/views/edit.ejs", {
          page_name: "business-partners-management",
          page_title: "Business Partners Edit",
          user: req.user,
          response: categoyInfo,
        });
      } else {
        req.flash("error", "Sorry, record not found!");
        res.redirect(namedRouter.urlFor("business-partners.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("business-partners.list"));
    }
  }

  /* @Method: delete
  // @Description: business partners delete action
  */
  async delete(req, res) {
    try {
      let categoryDelete = await businessRepoObj.updateById(req.params.id, {
        isDeleted: true,
      });
      req.flash("success", "Business Partners removed successfully");
      res.redirect(namedRouter.urlFor("business-partners.list"));
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("business-partners.list"));
    }
  }

  /*
  // @Method: statusChange
  // @Description: business-partners status change action
  */
  async statusChange(req, res) {
    try {
      let categoryInfo = await businessRepoObj.getById(req.params.id);

      if (!_.isEmpty(categoryInfo)) {
        let categoryStatus =
          categoryInfo.status == "Active" ? "Inactive" : "Active";
        let categoryUpdate = businessRepoObj.updateById(req.params.id, {
          status: categoryStatus,
        });

        req.flash("success", "Business Partners status updated successfully");
        res.redirect(namedRouter.urlFor("business-partners.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("business-partners.list"));
    }
  }



  /*
  // @Method: unapprovedStatusChange
  // @Description: Unapproved business-partners status change action
  */
  async unapprovedStatusChange(req, res) {
    try {
      let categoryInfo = await businessRepoObj.getById(req.params.id);

      if (!_.isEmpty(categoryInfo)) {

        let promo = await generatePromoCode(categoryInfo.name);
        let updateCode = await businessRepoObj.updateById(categoryInfo._id, {
          'validity_start_date': new Date(),
          'validity_end_date': req.body.end_date,
          'promo_code': promo,
          'status': req.body.status
        });

        if (updateCode) {
          let locals = {
            'name': categoryInfo.name.trim(),
            'promo_code': updateCode.promo_code.trim(),
            'validity_start_date': moment(updateCode.validity_start_date).format('MMMM Do YYYY, dddd'),
            'validity_end_date': moment(updateCode.validity_end_date).format('MMMM Do YYYY, dddd')
          }

          let abc = await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, categoryInfo.email.trim(), `Business Partner Approval || ${project_name}`, "approve-business-partner", locals);

          return res.json({ message: "Business Partner approved successfully & promo code has been sent to the email." });
        } else {
          return res.json({ message: "Unable to approve Business Partner at this moment!" });
        }
      }
    } catch (e) {
      console.log("Error:", e);
      return res.json({ message: e.message });
    }
  };




  /*
  // @Method: updatePromoExpiry
  // @Description: business-partners promo expiry date update
*/
  async updatePromoExpiry(req, res) {
    try {
      let bodyData = req.body;

      let categoryInfo = await businessRepoObj.getById(mongoose.Types.ObjectId(bodyData._id));

      if (!_.isEmpty(categoryInfo)) {
        let dateInIso = new Date(bodyData.validity_end_date).toISOString();

        let updatedData = await businessRepoObj.updateById(categoryInfo._id, { 'validity_end_date': dateInIso });

        let locals = {
          'name': categoryInfo.name.trim(),
          'promo_code': updatedData.promo_code?.trim(), 
          'updated_expiry_date': moment(updatedData.validity_end_date).format('MMMM Do YYYY, dddd')
        };

        try {
          let abc = await emailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, categoryInfo.email?.trim(), `Promo Code Expiry Updated || ${project_name}`, "business-partner-update-expiry", locals);

        } catch (emailError) {
          console.error("Error sending email:", emailError);
        }

        // Checking and passing if the request is from AJAX
        if (req.xhr || req.headers.accept.indexOf('json') > -1) {
          return res.status(200).json({ success: true, message: "Business Partner promo expiry updated successfully" });
        }

        // Redirecting here for non-AJAX requests
        req.flash("success", "Business Partner promo expiry updated successfully");
        return res.redirect(namedRouter.urlFor("business-partners.list"));
      } else {
        throw new Error("Business Partner not found");
      }
    } catch (e) {
      if (req.xhr || req.headers.accept.indexOf('json') > -1) {
        return res.status(500).json({ success: false, message: e.message });
      }
      req.flash("error", e.message);
      return res.redirect(namedRouter.urlFor("business-partners.list"));
    }
  }




}

module.exports = new BusinessPartnersController();



async function generatePromoCode(companyName) {
  try {
    let companyPrefix = companyName.replace(/\s+/g, '').toUpperCase().substring(0, 4);
    let randomDigits = Math.floor(1000 + Math.random() * 9000);
    let promoCode = companyPrefix + randomDigits;

    return promoCode;
  } catch (e) {
    console.error("Error generating promo code:", e.message);
    throw new Error("Failed to generate promo code");
  }
}
