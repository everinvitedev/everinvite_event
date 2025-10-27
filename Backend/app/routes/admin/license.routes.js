const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const licenseController = require('../../modules/license/controllers/license.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

//authentication section of color
namedRouter.all('/license*', auth.authenticate);

// admin license list route

namedRouter.post("license.getall", '/license/getall', async (req, res) => {
    try {
        const success = await licenseController.getAll(req, res);
        res.send({"meta": success.meta, "data": success.data});
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("license.list", '/license/list',licenseController.list);
namedRouter.get("license.create", '/license/create', licenseController.create);
namedRouter.post("license.insert", '/license/insert', request_param.any(), licenseController.insert);
namedRouter.get("license.edit", '/license/edit/:id',licenseController.edit);
namedRouter.post("license.update", '/license/update',request_param.any(),licenseController.update);
namedRouter.get("license.statusChange", '/license/status-change/:id', request_param.any(), licenseController.statusChange);
namedRouter.get("license.delete", "/license/delete/:id", licenseController.delete);



//Export the express.Router() instance
module.exports = router;