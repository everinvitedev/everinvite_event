const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const backgroundController = require('../../modules/background/controllers/background.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/background")) {
            fs.mkdirSync("./public/uploads/background");
        }

        callback(null, "./public/uploads/background");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

//authentication section of stamp
namedRouter.all('/background*', auth.authenticate);

// admin stamp list route
namedRouter.post("background.getall", '/background/getall', async (req, res) => {
    try {
        const success = await backgroundController.getAll(req, res);
        res.send({ "meta": success.meta, "data": success.data });
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("background.list", '/background/list', backgroundController.list);
namedRouter.get("background.create", '/background/create', backgroundController.create);
namedRouter.post("background.insert", '/background/insert', request_param.any(), backgroundController.insert);
namedRouter.get("background.edit", '/background/edit/:id', backgroundController.edit);
namedRouter.post("background.update", '/background/update', request_param.any(), backgroundController.update);
namedRouter.get("background.statusChange", '/background/status-change/:id', request_param.any(), backgroundController.statusChange);
namedRouter.get("background.delete", "/background/delete/:id", backgroundController.delete);



//Export the express.Router() instance
module.exports = router;