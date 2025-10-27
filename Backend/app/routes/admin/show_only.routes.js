const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const showonlyController = require('../../modules/show_only/controllers/show_only.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

//authentication section of brand
namedRouter.all('/show-only*', auth.authenticate);

// admin brand list route

namedRouter.post("show-only.getall", '/show-only/getall', async (req, res) => {
    try {
        const success = await showonlyController.getAll(req, res);
        res.send({"meta": success.meta, "data": success.data});
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("show-only.list", '/show-only/list',showonlyController.list);
namedRouter.get("show-only.create", '/show-only/create', showonlyController.create);
namedRouter.post("show-only.insert", '/show-only/insert', request_param.any(), showonlyController.insert);
namedRouter.get("show-only.edit", '/show-only/edit/:id',showonlyController.edit);
namedRouter.post("show-only.update", '/show-only/update',request_param.any(),showonlyController.update);
namedRouter.get("show-only.statusChange", '/show-only/status-change/:id', request_param.any(), showonlyController.statusChange);
namedRouter.get("show-only.delete", "/show-only/delete/:id", showonlyController.delete);



//Export the express.Router() instance
module.exports = router;