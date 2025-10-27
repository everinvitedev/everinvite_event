const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const envelopeController = require('../../modules/envelope/controllers/envelope.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/envelope")) {
            fs.mkdirSync("./public/uploads/envelope");
        }

        callback(null, "./public/uploads/envelope");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});


namedRouter.all('/envelope*', auth.authenticate);

namedRouter.post("envelope.getall", '/envelope/getall', async (req, res) => {
    try {
        const success = await envelopeController.getAll(req, res);
        res.send({ "meta": success.meta, "data": success.data });
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("envelope.list", '/envelope/list', envelopeController.list);
namedRouter.get("envelope.create", '/envelope/create', envelopeController.create);
namedRouter.post("envelope.insert", '/envelope/insert', uploadFile.any(), envelopeController.insert);
namedRouter.get("envelope.edit", '/envelope/edit/:id', envelopeController.edit);
namedRouter.post("envelope.update", '/envelope/update', uploadFile.any(), envelopeController.update);
namedRouter.get("envelope.statusChange", '/envelope/status-change/:id', uploadFile.any(), envelopeController.statusChange);
namedRouter.get("envelope.delete", "/envelope/delete/:id", envelopeController.delete);



module.exports = router;