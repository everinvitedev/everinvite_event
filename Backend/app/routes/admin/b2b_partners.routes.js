const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const businessPartnersController = require('../../modules/b2b_partners/controllers/b2b_partners.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/business")) {
            fs.mkdirSync("./public/uploads/business");
        }

        callback(null, "./public/uploads/business");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

//authentication section of business-partners
namedRouter.all('/business-partners*', auth.authenticate);

// admin business-partners list route

namedRouter.post("business-partners.getall", '/business-partners/getall', async (req, res) => {
    try {
        const success = await businessPartnersController.getAll(req, res);
        res.send({ "meta": success.meta, "data": success.data });
    } catch (error) {
        res.status(error.status).send(error);
    }
});


namedRouter.post("business-partners.getall.approved", '/business-partners/getall/approved', async (req, res) => {
    try {
        const success = await businessPartnersController.getAllApproved(req, res);
        res.send({ "meta": success.meta, "data": success.data });
    } catch (error) {
        res.status(error.status).send(error);
    }
});

namedRouter.get("business-partners.list", '/business-partners/list', businessPartnersController.list);
namedRouter.get("business-partners.unapproved.list", '/business-partners/unapproved/list', businessPartnersController.unapprovedList);
namedRouter.get("business-partners.create", '/business-partners/create', businessPartnersController.create);
namedRouter.post("business-partners.insert", '/business-partners/insert', uploadFile.any(), businessPartnersController.insert);
namedRouter.get("business-partners.edit", '/business-partners/edit/:id', businessPartnersController.edit);
namedRouter.post("business-partners.update", '/business-partners/update', uploadFile.any(), businessPartnersController.update);
namedRouter.get("business-partners.statusChange", '/business-partners/status-change/:id', request_param.any(), businessPartnersController.statusChange);
namedRouter.get("business-partners.delete", "/business-partners/delete/:id", businessPartnersController.delete);

namedRouter.put("business-partners.unapproved.statusChange", '/business-partners/unapproved/status-change/:id', request_param.any(), businessPartnersController.unapprovedStatusChange);
namedRouter.post("business-partners.update.expiry", '/business-partners/update/expiry', request_param.any(), businessPartnersController.updatePromoExpiry);




//Export the express.Router() instance
module.exports = router;