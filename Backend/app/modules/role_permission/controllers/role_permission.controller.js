const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);
const rolepermissionRepoObj = require("../repositories/role_permission.repository");
const roleRepoObj = require('../../role/repositories/role.repository');
const mongoose = require("mongoose");
const slug = require('slugify');
class RolePermissionController {
  constructor() { }

  async list(req, res) {
    try {
      res.render("role_permission/views/list.ejs", {
        page_name: "role-permission-management",
        page_title: "Role Permission List",
        user: req.user
      });

    } catch (e) {
      return res.status(500).send({
        message: e.message
      });

    }
  }
  /* @Method: update
  // @Description: role permission update action
  */
  async update(req, res) {
    try {
      let isExistsPermission = await rolepermissionRepoObj.getByField({
        role: mongoose.Types.ObjectId(req.body.role),
        _id: { $ne: req.body.id },
        isDeleted: false,
        status: "Active"
      });
      if (_.isEmpty(isExistsPermission)) {
        req.body.permissionall = req.body.permissionall ? req.body.permissionall : [];
        const rolepermissionId = new mongoose.Types.ObjectId(req.body.id);

        let rolepermisionUpdate = await rolepermissionRepoObj.updateById(
          rolepermissionId,
          req.body
        );
        if (rolepermisionUpdate) {
          req.flash("success", "Role permission updated successfully");
          res.redirect(namedRouter.urlFor("role-permission.list"));
        } else {
          res.redirect(
            namedRouter.urlFor("role-permission.edit", {
              id: rolepermissionId,
            })
          );
        }
      } else {
        req.flash("error", "Permissions already assigned against this role ");
        res.redirect(namedRouter.urlFor("role-permission.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(
        namedRouter.urlFor("role-permission.list")
      );
    }
  }

  /* @Method: getAll
  // @Description: To get all the role permission from DB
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

      let record = await rolepermissionRepoObj.getAll(req);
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
  // @Description:  role permission edit page
  */

  async edit(req, res) {
    try {
      let rolePermissionInfo = await rolepermissionRepoObj.getById(req.params.id);
      let role = await roleRepoObj.getAllByField({ role: { $nin: ["admin", "user"] }, isDeleted: false });
      res.render("role_permission/views/edit.ejs", {
        page_name: "role-permission-management",
        page_title: "Role Permission Edit",
        user: req.user,
        response: JSON.parse(JSON.stringify(rolePermissionInfo)),
        roleData: role,
      });

    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("role-permission.edit"));
    }
  }
  /*
  // @Method: statusChange
  // @Description: role permission status change action
  */
  async statusChange(req, res) {
    try {
      let rolepermissionInfo = await rolepermissionRepoObj.getById(req.params.id);

      if (!_.isEmpty(rolepermissionInfo)) {
        let categoryStatus =
          rolepermissionInfo.status == "Active" ? "Inactive" : "Active";
        let permissionUpdate = rolepermissionRepoObj.updateById(req.params.id, {
          status: categoryStatus,
        });

        req.flash("success", "Role permission status has changed successfully");
        res.redirect(namedRouter.urlFor("role-permission.list"));
      }
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("role-permission.list"));
    }
  }

  /* @Method: delete
  // @Description: role permission delete action
  */
  async delete(req, res) {
    try {
      let rolepermissionDelete = await rolepermissionRepoObj.updateById(req.params.id, {
        isDeleted: true,
      });
      req.flash("success", "Role permission removed successfully");
      res.redirect(namedRouter.urlFor("role-permission.list"));
    } catch (e) {
      req.flash("error", e.message);
      res.redirect(namedRouter.urlFor("role-permission.list"));
    }
  }
}

module.exports = new RolePermissionController();
