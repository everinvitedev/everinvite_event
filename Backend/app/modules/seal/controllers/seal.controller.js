const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const mongoose = require("mongoose");
const sealRepo = require("../repositories/seal.repository");
const slug = require('slugify');
class SealController {
  constructor() { }

  /* @Method: list
  // @Description: View for all the seal from DB
  */

  async list(req, res) {
    try {
      let status = '';
      if (req.query.status) {
        status = req.query.status;
      }
      res.render("seal/views/list.ejs", {
        page_name: "seal-management",
        page_title: "Seal List",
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
  // @Description:  seal create page
  */

  async create(req, res) {
    try {
      res.render("seal/views/add.ejs", {
        page_name: "seal-management",
        page_title: "Seal Add",
        user: req.user
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("seal.list"));
    }
  }

  /*
  // @Method: insert
  // @Description:  Insert seal into DB
  */
  async insert(req, res) {
    try {


      const imageFile = req.files ? req.files.find(file => file.fieldname === 'image') : null;
      if (!imageFile) {
        req.flash("error", "Image file is required.");
        return res.redirect(namedRouter.urlFor("seal.create"));
      }
      const validImageTypes = ["image/jpeg", "image/png", "image/jpg"];
      if (!validImageTypes.includes(imageFile.mimetype)) {
        req.flash("error", "Only JPG and PNG and JPEG files are allowed.");
        return res.redirect(namedRouter.urlFor("seal.create"));
      }
      if (req.files && req.files.length) {
        req.files.forEach((file) => {
          req.body[file.fieldname] = file.filename;
        });
      }
      let savebrand = await sealRepo.save(req.body);
      if (!_.isEmpty(savebrand)) {
        req.flash("success", "Seal added successfully.");
        res.redirect(namedRouter.urlFor("seal.list"));
      } else {
        req.flash("error", "Seal not added successfully.");
        res.redirect(namedRouter.urlFor("seal.create"));
      }
    } catch (e) {
      req.flash("error", e);
      res.redirect(namedRouter.urlFor("seal.create"));
    }
  }

  /* @Method: update
  // @Description: seal update action
  */
  async update(req, res) {
    try {
      const sealId = new mongoose.Types.ObjectId(req.body.id);
      // const imageFile = req.files ? req.files.find(file => file.fieldname === 'image') : null;
      // if (!imageFile) {
      //   req.flash("error", "Image file is required.");
      //   return res.redirect(namedRouter.urlFor("seal.create"));
      // }

      if (req.files && req.files.length) {
        req.files.forEach((file) => {
          req.body[file.fieldname] = file.filename;
        });
      }
      // const validImageTypes = ["image/jpeg", "image/png", "image/jpg"];
      // if (!validImageTypes.includes(imageFile.mimetype)) {
      //   req.flash("error", "Only JPG and PNG and JPEG files are allowed.");
      //   return res.redirect(namedRouter.urlFor("seal.edit", {
      //     id: sealId,
      //   }));
      // }
      let sealUpdate = await sealRepo.updateById(
        sealId,
        req.body
      );
      if (sealUpdate) {
        req.flash("success", "Seal updated successfully");
        res.redirect(namedRouter.urlFor("seal.list"));
      } else {
        res.redirect(
          namedRouter.urlFor("seal.edit", {
            id: sealId,
          })
        );
      }
    } catch (e) {
      const sealId = req.body.id;
      req.flash("error", e.message);
      res.redirect(
        namedRouter.urlFor("seal.edit", {
          id: sealId,
        })
      );
    }
  }

  /* @Method: getAll
  // @Description: To get all the seal from DB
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

      let record = await sealRepo.getAll(req);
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
  // @Description:  seal edit page
  */

  async edit(req, res) {
    try {
      let sealInfo = await sealRepo.getById(req.params.id);
      if (!_.isEmpty(sealInfo)) {
        res.render("seal/views/edit.ejs", {
          page_name: "seal-management",
          page_title: "Seal Edit",
          user: req.user,
          response: sealInfo
        });
      } else {
        req.flash("error", "Sorry, record not found!");
        res.redirect(namedRouter.urlFor("seal.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("seal.list"));
    }
  }

  /* @Method: delete
  // @Description: seal delete action
  */
  async delete(req, res) {
    try {
      let sealDelete = await sealRepo.updateById(req.params.id, {
        isDeleted: true,
      });
      req.flash("success", "Seal removed successfully");
      res.redirect(namedRouter.urlFor("seal.list"));
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("seal.list"));
    }
  }

  /*
  // @Method: statusChange
  // @Description: seal status change action
  */
  async statusChange(req, res) {
    try {
      let sealInfo = await sealRepo.getById(req.params.id);

      if (!_.isEmpty(sealInfo)) {
        let sealStatus =
          sealInfo.status == "Active" ? "Inactive" : "Active";
        let sealUpdate = sealRepo.updateById(req.params.id, {
          status: sealStatus,
        });

        req.flash("success", "Seal status has changed successfully");
        res.redirect(namedRouter.urlFor("seal.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("seal.list"));
    }
  }
}

module.exports = new SealController();
