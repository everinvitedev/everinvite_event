const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const cardtemplatePlanController = require('../../modules/card_template_plan_management/controllers/card_template_plan_management.controller');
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
namedRouter.all('/card-template-plan*', auth.authenticate);

// admin card template list route

namedRouter.post("card-template-plan.getall", '/card-template-plan/getall', async (req, res) => {
    try {
        const success = await cardtemplatePlanController.getAll(req, res);
        res.send({ "meta": success.meta, "data": success.data });
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("card-template-plan.list", '/card-template-plan/list', request_param.any(),cardtemplatePlanController.list);
namedRouter.get("card-template-plan.create", '/card-template-plan/create', request_param.any(),cardtemplatePlanController.create);
namedRouter.post("card-template-plan.insert", '/card-template-plan/insert', uploadFile.any(), cardtemplatePlanController.insert);
namedRouter.get("card-template-plan.edit", '/card-template-plan/edit/:id', cardtemplatePlanController.edit);
namedRouter.post("card-template-plan.update", '/card-template-plan/update', uploadFile.any(), cardtemplatePlanController.update);
namedRouter.get("card-template-plan.statusChange", '/card-template-plan/status-change/:id', uploadFile.any(), cardtemplatePlanController.statusChange);
namedRouter.get("card-template-plan.delete", "/card-template-plan/delete/:id", cardtemplatePlanController.delete);

namedRouter.post("card-template-plan.price", '/card-template-plan/price',request_param.any(), cardtemplatePlanController.calculatePrice);





//Export the express.Router() instance
module.exports = router;