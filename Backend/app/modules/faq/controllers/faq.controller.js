const mongoose = require("mongoose");
const faqRepo = require("faq/repositories/faq.repository");
const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const slug = require('slug');

class faqController {
  constructor() {
    this.users = [];
  }

  /* @Method: create
   // @Description: faq create screen
   */
  async create(req, res) {
    try {
      res.render('faq/views/add.ejs', {
        page_name: "FAQ-management",
        page_title: "FAQ Add",
        user: req.user,
      });
    } catch (e) {
      throw ({ message: e.message });
    }
  }
  /*  @Method: insert
        @Description: save faq
   */
  async insert(req, res) {
    try {
      let status = '';
      if (req.query.status) {
        status = req.query.status;
      }
      // req.body.question = req.body.question.trim();
      // req.body.answer = req.body.answer.trim();
      // if (_.isEmpty(req.body.question) || _.isEmpty(req.body.answer)) {
      //     req.flash('error', 'Field Should Not Be Empty!');
      //     res.redirect(namedRouter.urlFor('faq.create'));
      // } else {
      //     let isQuestionExists = await faqRepo.getByField({ 'question': { $regex: "^" + req.body.question.trim() + "$", $options: "i" }, isDeleted: false });
      //     if (!_.isEmpty(isQuestionExists)) {
      //         req.flash('error', 'FAQ Question Already Exists!');
      //         res.redirect(namedRouter.urlFor('faq.create'));
      //     } else {
      let saveData = await faqRepo.save(req.body);
      if (!_.isEmpty(saveData) && saveData._id) {
        req.flash('success', 'FAQ Added Successfully!');
        res.redirect(namedRouter.urlFor('faq.list'));
      } else {
        req.flash('error', 'FAQ Not Added Successfully!');
        res.redirect(namedRouter.urlFor('faq.create'));
      }
      // }
      // }
    } catch (err) {

      throw err;
    }
  }


  async edit(req, res) {
    try {
      let getfaq = await faqRepo.getByField({ 'isDeleted': false, "status": "Active" })
      // console.log("Data -->", getfaq);

      let result = {};
      res.render('faq/views/edit.ejs', {
        page_name: "FAQ-management",
        page_title: "FAQ CMS Edit",
        user: req.user,
        response: getfaq
      });
    } catch (e) {
      return res.status(500).send({ message: e.message });
    }
  };

  /* @Method: list
    // @Description: To get all the faq from DB
    */
  async list(req, res) {
    try {
      let status = "";
      if (req.query.status) {
        status = req.query.status;
      }
      let totalFAQ = await faqRepo.getDocumentCount({ isDeleted: false });
      res.render("faq/views/list.ejs", {
        page_name: "FAQ-management",
        page_title: "FAQ Management",
        user: req.user,
        totalFAQ,
        status,
      });
    } catch (e) {
      return res.status(500).send({
        message: e.message,
      });
    }
  }

  /* @Method: getAllfaq
    // @Description: To get all the faq from DB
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
      let faqData = await faqRepo.getAll(req);
      let data = {
        recordsTotal: faqData.total,
        recordsFiltered: faqData.total,
        data: faqData.docs,
      };
      return {
        status: 200,
        data: data,
        message: `Data fetched successfully.`,
      };
    } catch (e) {
      return {
        status: 500,
        data: [],
        message: e.message,
      };
    }
  }

  /* @Method: update
    // @Description: faq update action
    */
  async update(req, res) {
    try {
      const faqId = mongoose.Types.ObjectId(req.body.id);
      if (req.files && req.files.length) {
        req.files.forEach((file) => {
          req.body[file.fieldname] = file.filename;
        });
      }

      if (req.body.seo_schema) {
        req.body.seo_schema = JSON.stringify(req.body.seo_schema, null, 2);
      }

      let faqIdUpdate = await faqRepo.updateById(req.body, faqId);
      if (faqIdUpdate && faqIdUpdate._id) {
        req.flash('success', "FAQ Updated Successfully");
        res.redirect(namedRouter.urlFor('faq.edit'));
      } else {
        req.flash('error', "Failed to update FAQ answer!");
        res.redirect(namedRouter.urlFor('faq.edit'));
      }
    } catch (e) {
      return res.status(500).send({ message: e.message });
    }
  }

  // /* @Method: details
  // // @Description: faq details
  // */
  async details(req, res) {
    try {
      const faqId = mongoose.Types.ObjectId(req.params.id);
      let faqData = await faqRepo.getById(faqId);
      if (!_.isEmpty(faqData)) {
        res.render("faq/views/details.ejs", {
          page_name: "FAQ-management",
          page_title: "faq Details",
          user: req.user,
          response: cmsData,
        });
      } else {
        req.flash("error", "FAQ data does not exist!");
      }
    } catch (e) {
      console.log(e);
      return res.status(500).send({ message: e.message });
    }
  }

  /*
       @Method: statusChange
       @Description: Change The status Of faq
   
   */
  async statusChange(req, res) {
    try {
      let faqInfo = await faqRepo.getById(req.params.id);
      if (!_.isEmpty(faqInfo)) {
        let faqStatus = req.query.status;
        let faqStatusUpdate = await faqRepo.updateById({ status: faqStatus }, req.params.id);
        if (!_.isEmpty(faqStatusUpdate) && faqStatusUpdate._id) {
          req.flash("success", "FAQ status has been changed successfully");
        } else {
          req.flash('error', "Something went wrong!");
        }
        if (req.query.path) {
          res.redirect(req.query.path);
        } else {
          res.redirect(namedRouter.urlFor('faq.list'));
        }
      } else {
        req.flash("error", "Something went wrong!");
        res.redirect(namedRouter.urlFor("faq.list"));
      }
    } catch (err) {
      throw err;
    }
  };

  /* @Method: delete
  // @Description: faq Delete
  */
  async delete(req, res) {
    try {
      let faqDelete = await faqRepo.updateById({
        "isDeleted": true
      }, req.params.id);
      if (!_.isEmpty(faqDelete) && faqDelete._id) {
        req.flash('success', 'FAQ Data Has Been Deleted Successfully');
      } else {
        req.flash('error', 'Failed to delete faq');
      }
      res.redirect(namedRouter.urlFor('faq.list'));
    } catch (e) {
      return res.status(500).send({
        message: e.message
      });
    }
  };

}

module.exports = new faqController();
