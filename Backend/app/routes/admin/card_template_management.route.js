const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const cardtemplateController = require('card_template_management/controllers/card_template_management.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/card_template")) {
            fs.mkdirSync("./public/uploads/card_template");
        }

        callback(null, "./public/uploads/card_template");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

//authentication section of card template
namedRouter.all('/card-template*', auth.authenticate);

// admin card template list route

namedRouter.post("card-template.getall", '/card-template/getall', async (req, res) => {
    try {
        const success = await cardtemplateController.getAll(req, res);
        res.send({ "meta": success.meta, "data": success.data });
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("card-template.list", '/card-template/list', cardtemplateController.list);
namedRouter.get("card-template.create", '/card-template/create', cardtemplateController.create);
namedRouter.post("card-template.insert", '/card-template/insert', uploadFile.any(), cardtemplateController.insert);
namedRouter.get("card-template.edit", '/card-template/edit/:id', cardtemplateController.edit);
namedRouter.post("card-template.update", '/card-template/update', uploadFile.any(), cardtemplateController.update);
namedRouter.get("card-template.statusChange", '/card-template/status-change/:id', uploadFile.any(), cardtemplateController.statusChange);
namedRouter.get("card-template.delete", "/card-template/delete/:id", cardtemplateController.delete);





//Export the express.Router() instance
module.exports = router;