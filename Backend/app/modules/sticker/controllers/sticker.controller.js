const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const mongoose = require("mongoose");
const stickerRepo = require("sticker/repositories/sticker.repository.js");
const userRepo =require('../../user/repositories/user.repository');


class StickerController {
  constructor() { }

  /* @Method: list
  // @Description: View for all the stickers from DB
  */

  async list(req, res) {
    try {
      let status = '';
      if (req.query.status) {
        status = req.query.status;
      }
      let addedByUsers = await userRepo.getAddedByUsers();
      res.render("sticker/views/list.ejs", {
        page_name: "sticker-management",
        page_title: "Stickers List",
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
  // @Description: Sticker create page
  */

  async create(req, res) {
    try {
      res.render("sticker/views/add.ejs", {
        page_name: "sticker-management",
        page_title: "Sticker Add",
        user: req.user
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("sticker.list"));
    }
  };



  /*
  // @Method: insert
  // @Description:  Insert sticker into DB
  */
  async insert(req, res) {
    try {
      req.body.added_by_user_id = mongoose.Types.ObjectId(req.user._id);

      if (req.files && req.files.length) {
        req.files.forEach((file) => {
          req.body[file.fieldname] = file.filename;
        });
      }
      let savebrand = await stickerRepo.save(req.body);
      if (!_.isEmpty(savebrand)) {
        req.flash("success", "Sticker added successfully.");
        res.redirect(namedRouter.urlFor("sticker.list"));
      } else {
        req.flash("error", "Unable to add Sticker at this moment!");
        res.redirect(namedRouter.urlFor("sticker.create"));
      }
    } catch (e) {
      req.flash("error", e);
      res.redirect(namedRouter.urlFor("sticker.create"));
    }
  };



  /* @Method: update
  // @Description: Sticker update action
  */
  async update(req, res) {
    try {
      const sealId = new mongoose.Types.ObjectId(req.body.id);
      if (req.files && req.files.length) {
        req.files.forEach((file) => {
          req.body[file.fieldname] = file.filename;
        });
      }
      let sealUpdate = await stickerRepo.updateById(req.body, sealId);
      if (sealUpdate) {
        req.flash("success", "Sticker updated successfully");
        res.redirect(namedRouter.urlFor("sticker.list"));
      } else {
        res.redirect(namedRouter.urlFor("sticker.edit", { id: sealId }));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("sticker.edit", { id: req.body.id }));
    }
  };



  /* @Method: getAll
  // @Description: To get all the sticker from DB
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

      let record = await stickerRepo.getAll(req);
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
  // @Description: Sticker edit page
  */
  async edit(req, res) {
    try {
      let stickerInfo = await stickerRepo.getById(mongoose.Types.ObjectId(req.params.id));

      if (!_.isEmpty(stickerInfo)) {
        res.render("sticker/views/edit.ejs", {
          page_name: "sticker-management",
          page_title: "Sticker Edit",
          user: req.user,
          response: stickerInfo
        });
      } else {
        req.flash("error", "Sorry, record not found!");
        res.redirect(namedRouter.urlFor("sticker.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("sticker.list"));
    }
  };



  /* @Method: delete
  // @Description: Sticker delete action
  */
  async delete(req, res) {
    try {
      let sealDelete = await stickerRepo.updateById({ isDeleted: true }, mongoose.Types.ObjectId(req.params.id));
      req.flash("success", "Sticker removed successfully");
      res.redirect(namedRouter.urlFor("sticker.list"));
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("sticker.list"));
    }
  };




  /*
  // @Method: statusChange
  // @Description: sticker status change action
  */
  async statusChange(req, res) {
    try {
      let sealInfo = await stickerRepo.getById(req.params.id);

      if (!_.isEmpty(sealInfo)) {
        let sealStatus = sealInfo.status == "Active" ? "Inactive" : "Active";
        let sealUpdate = stickerRepo.updateById({ 'status': sealStatus }, mongoose.Types.ObjectId(req.params.id));

        req.flash("success", "Sticker status has changed successfully");
        res.redirect(namedRouter.urlFor("sticker.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("sticker.list"));
    }
  }
}

module.exports = new StickerController();
