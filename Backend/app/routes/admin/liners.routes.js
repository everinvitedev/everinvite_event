const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const linerController = require('../../modules/liners/controllers/liners.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/liner")) {
            fs.mkdirSync("./public/uploads/liner");
        }

        callback(null, "./public/uploads/liner");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

//authentication section of liner
namedRouter.all('/liner*', auth.authenticate);

// admin liner list route
namedRouter.post("liner.getall", '/liner/getall', async (req, res) => {
    try {
        const success = await linerController.getAll(req, res);
        res.send({ "meta": success.meta, "data": success.data });
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("liner.list", '/liner/list', linerController.list);
namedRouter.get("liner.create", '/liner/create', linerController.create);
namedRouter.post("liner.insert", '/liner/insert', uploadFile.any(), linerController.insert);
namedRouter.get("liner.edit", '/liner/edit/:id', linerController.edit);
namedRouter.post("liner.update", '/liner/update', uploadFile.any(), linerController.update);
namedRouter.get("liner.statusChange", '/liner/status-change/:id', uploadFile.any(), linerController.statusChange);
namedRouter.get("liner.delete", "/liner/delete/:id", linerController.delete);



//Export the express.Router() instance
module.exports = router;