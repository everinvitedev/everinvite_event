const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const mongoose = require("mongoose");
const stampRepo = require("stamp/repositories/stamp.repository.js");


class StampController {
  constructor() { }

  /* @Method: list
  // @Description: View for all the stamps from DB
  */

  async list(req, res) {
    try {
      let status = '';
      if (req.query.status) {
        status = req.query.status;
      }
      res.render("stamp/views/list.ejs", {
        page_name: "stamp-management",
        page_title: "Stamps List",
        user: req.user,
        status: status
      });
    } catch (e) {
      return res.status(500).send({ message: e.message });
    }
  };



  /*
  // @Method: create
  // @Description: Stamp create page
  */

  async create(req, res) {
    try {
      res.render("stamp/views/add.ejs", {
        page_name: "stamp-management",
        page_title: "Stamp Add",
        user: req.user
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("stamp.list"));
    }
  };



  /*
  // @Method: insert
  // @Description:  Insert Stamp into DB
  */
  async insert(req, res) {
    try {
      req.body.added_by_user_id = mongoose.Types.ObjectId(req.user._id);

      if (req.files && req.files.length) {
        req.files.forEach((file) => {
          req.body[file.fieldname] = file.filename;
        });
      }
      let savebrand = await stampRepo.save(req.body);
      if (!_.isEmpty(savebrand)) {
        req.flash("success", "Stamp added successfully.");
        res.redirect(namedRouter.urlFor("stamp.list"));
      } else {
        req.flash("error", "Unable to add Stamp at this moment!");
        res.redirect(namedRouter.urlFor("stamp.create"));
      }
    } catch (e) {
      req.flash("error", e);
      res.redirect(namedRouter.urlFor("stamp.create"));
    }
  };



  /* @Method: update
  // @Description: Stamp update action
  */
  async update(req, res) {
    try {
      const sealId = new mongoose.Types.ObjectId(req.body.id);
      if (req.files && req.files.length) {
        req.files.forEach((file) => {
          req.body[file.fieldname] = file.filename;
        });
      }
      let sealUpdate = await stampRepo.updateById(req.body, sealId);
      if (sealUpdate) {
        req.flash("success", "Stamp updated successfully");
        res.redirect(namedRouter.urlFor("stamp.list"));
      } else {
        res.redirect(namedRouter.urlFor("stamp.edit", { id: sealId }));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("stamp.edit", { id: req.body.id }));
    }
  };



  /* @Method: getAll
  // @Description: To get all the stamp from DB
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

      let record = await stampRepo.getAll(req);
      let data = {
        recordsTotal: record.total,
        recordsFiltered: record.total,
        data: record.docs,
      };

      return { status: 200, data: data, message: `Data fetched successfully.` };
    } catch (e) {
      return { status: 500, data: [], message: e.message };
    }
  };



  /*
  // @Method: edit
  // @Description: Stamp edit page
  */
  async edit(req, res) {
    try {
      let stampInfo = await stampRepo.getById(mongoose.Types.ObjectId(req.params.id));

      if (!_.isEmpty(stampInfo)) {
        res.render("stamp/views/edit.ejs", {
          page_name: "stamp-management",
          page_title: "Stamp Edit",
          user: req.user,
          response: stampInfo
        });
      } else {
        req.flash("error", "Sorry, record not found!");
        res.redirect(namedRouter.urlFor("stamp.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("stamp.list"));
    }
  };



  /* @Method: delete
  // @Description: Stamp delete action
  */
  async delete(req, res) {
    try {
      let sealDelete = await stampRepo.updateById({ isDeleted: true }, mongoose.Types.ObjectId(req.params.id));
      req.flash("success", "Stamp removed successfully");
      res.redirect(namedRouter.urlFor("stamp.list"));
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("stamp.list"));
    }
  };




  /*
  // @Method: statusChange
  // @Description: Stamp status change action
  */
  async statusChange(req, res) {
    try {
      let sealInfo = await stampRepo.getById(req.params.id);

      if (!_.isEmpty(sealInfo)) {
        let sealStatus = sealInfo.status == "Active" ? "Inactive" : "Active";
        let sealUpdate = stampRepo.updateById({ 'status': sealStatus }, mongoose.Types.ObjectId(req.params.id));

        req.flash("success", "Stamp status has changed successfully");
        res.redirect(namedRouter.urlFor("stamp.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("stamp.list"));
    }
  }
}

module.exports = new StampController();
