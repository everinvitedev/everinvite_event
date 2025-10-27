const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const mongoose = require("mongoose");
const linerRepo = require("../repositories/liners.repository");
const userRepo = require('../../user/repositories/user.repository');

class LinerController {
  constructor() { }

  /* @Method: list
  // @Description: View for all the liners from DB
  */

  async list(req, res) {
    try {
      let status = '';
      if (req.query.status) {
        status = req.query.status;
      }
      let addedByUsers = await userRepo.getAddedByUsers();
      res.render("liners/views/list.ejs", {
        page_name: "liner-management",
        page_title: "Liners List",
        user: req.user,
        addedByUsers: addedByUsers,
        status: status
      });
    } catch (e) {
      return res.status(500).send({ message: e.message });
    }
  };



  /*
  // @Method: create
  // @Description: Liner create page
  */

  async create(req, res) {
    try {
      res.render("liners/views/add.ejs", {
        page_name: "liner-management",
        page_title: "Liner Add",
        user: req.user
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("liner.list"));
    }
  };



  /*
  // @Method: insert
  // @Description:  Insert liner into DB
  */
  async insert(req, res) {
    try {
      req.body.added_by_user_id = mongoose.Types.ObjectId(req.user._id);

      if (req.files && req.files.length) {
        req.files.forEach((file) => {
          req.body[file.fieldname] = file.filename;
        });
      }
      let savebrand = await linerRepo.save(req.body);
      if (!_.isEmpty(savebrand)) {
        req.flash("success", "Liner added successfully.");
        res.redirect(namedRouter.urlFor("liner.list"));
      } else {
        req.flash("error", "Unable to add Liner at this moment!");
        res.redirect(namedRouter.urlFor("liner.create"));
      }
    } catch (e) {
      req.flash("error", e);
      res.redirect(namedRouter.urlFor("liner.create"));
    }
  };



  /* @Method: update
  // @Description: Liner update action
  */
  async update(req, res) {
    try {
      const sealId = new mongoose.Types.ObjectId(req.body.id);
      if (req.files && req.files.length) {
        req.files.forEach((file) => {
          req.body[file.fieldname] = file.filename;
        });
      }
      let sealUpdate = await linerRepo.updateById(req.body, sealId);
      if (sealUpdate) {
        req.flash("success", "Liner updated successfully");
        res.redirect(namedRouter.urlFor("liner.list"));
      } else {
        res.redirect(namedRouter.urlFor("liner.edit", { id: sealId }));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("liner.edit", { id: req.body.id }));
    }
  };



  /* @Method: getAll
  // @Description: To get all the liner from DB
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

      let record = await linerRepo.getAll(req);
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
  // @Description: Liner edit page
  */

  async edit(req, res) {
    try {
      let linerInfo = await linerRepo.getById(mongoose.Types.ObjectId(req.params.id));

      if (!_.isEmpty(linerInfo)) {
        res.render("liners/views/edit.ejs", {
          page_name: "liner-managmgement",
          page_title: "Liner Edit",
          user: req.user,
          response: linerInfo
        });
      } else {
        req.flash("error", "Sorry, record not found!");
        res.redirect(namedRouter.urlFor("liner.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("liner.list"));
    }
  };



  /* @Method: delete
  // @Description: Liner delete action
  */
  async delete(req, res) {
    try {
      let sealDelete = await linerRepo.updateById({ isDeleted: true }, mongoose.Types.ObjectId(req.params.id));
      req.flash("success", "Liner removed successfully");
      res.redirect(namedRouter.urlFor("liner.list"));
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("liner.list"));
    }
  };




  /*
  // @Method: statusChange
  // @Description: Liner status change action
  */
  async statusChange(req, res) {
    try {
      let sealInfo = await linerRepo.getById(req.params.id);

      if (!_.isEmpty(sealInfo)) {
        let sealStatus = sealInfo.status == "Active" ? "Inactive" : "Active";
        let sealUpdate = linerRepo.updateById({ 'status': sealStatus }, mongoose.Types.ObjectId(req.params.id));

        req.flash("success", "Liner status has changed successfully");
        res.redirect(namedRouter.urlFor("liner.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("liner.list"));
    }
  }
}

module.exports = new LinerController();
