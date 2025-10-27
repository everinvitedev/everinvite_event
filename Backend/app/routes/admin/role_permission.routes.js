const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const rolepermissionController = require('../../modules/role_permission/controllers/role_permission.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();



//authentication section of rolepermission
namedRouter.all('/role-permission*', auth.authenticate);

// admin role permission list route

namedRouter.post("role-permission.getall", '/role-permission/getall', async (req, res) => {
    try {
        const success = await rolepermissionController.getAll(req, res);
        res.send({"meta": success.meta, "data": success.data});
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("role-permission.list", '/role-permission/list',rolepermissionController.list);
namedRouter.get("role-permission.edit", '/role-permission/edit/:id', request_param.any(), rolepermissionController.edit);
namedRouter.get("role-permission.statusChange", '/role-permission/status-change/:id', request_param.any(), rolepermissionController.statusChange);
namedRouter.post("role-permission.update", '/role-permission/update',request_param.any(),rolepermissionController.update);
namedRouter.get("role-permission.delete", "/role-permission/delete/:id", rolepermissionController.delete);




//Export the express.Router() instance
module.exports = router;