const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const stampController = require('../../modules/stamp/controllers/stamp.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/stamp")) {
            fs.mkdirSync("./public/uploads/stamp");
        }

        callback(null, "./public/uploads/stamp");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

//authentication section of stamp
namedRouter.all('/stamp*', auth.authenticate);

// admin stamp list route
namedRouter.post("stamp.getall", '/stamp/getall', async (req, res) => {
    try {
        const success = await stampController.getAll(req, res);
        res.send({ "meta": success.meta, "data": success.data });
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("stamp.list", '/stamp/list', stampController.list);
namedRouter.get("stamp.create", '/stamp/create', stampController.create);
namedRouter.post("stamp.insert", '/stamp/insert', uploadFile.any(), stampController.insert);
namedRouter.get("stamp.edit", '/stamp/edit/:id', stampController.edit);
namedRouter.post("stamp.update", '/stamp/update', uploadFile.any(), stampController.update);
namedRouter.get("stamp.statusChange", '/stamp/status-change/:id', uploadFile.any(), stampController.statusChange);
namedRouter.get("stamp.delete", "/stamp/delete/:id", stampController.delete);



//Export the express.Router() instance

module.exports = router;