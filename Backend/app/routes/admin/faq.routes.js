const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const querystring = require('querystring');
const multer = require('multer');
const faqController = require('faq/controllers/faq.controller');
const fs = require('fs');

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/faq")) {
            fs.mkdirSync("./public/uploads/faq");
        }
        if (!fs.existsSync("./public/uploads/faq")) {
            fs.mkdirSync("./public/uploads/faq");
        }
        callback(null, "./public/uploads/faq");

    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});
const request_param = multer();

/* faq Authentication route */
namedRouter.all('/faq*', auth.authenticate);

/* faq List Page */
namedRouter.get("faq.list", '/faq/list', faqController.list);

/* Get All faq */
namedRouter.post("faq.getall", '/faq/getall', async (req, res) => {
    try {
        const success = await faqController.getAll(req, res);
        res.send({
            "meta": success.meta,
            "data": success.data
        });
    } catch (error) {
        res.status(error.status).send(error);
    }
});

namedRouter.get("faq.create", '/faq/create', faqController.create)

/* faq Insert */
namedRouter.post("faq.insert", '/faq/insert', request_param.any(),faqController.insert);

namedRouter.get("faq.edit", '/faq/edit', faqController.edit)

/*Update faq details*/
namedRouter.post("faq.update", '/faq/update',uploadFile.any(),faqController.update);


/* faq status change*/
namedRouter.get("faq.statusChange", '/faq/status-change/:id', request_param.any(), faqController.statusChange);

/* faq Delete Route */
namedRouter.get("faq.delete", "/faq/delete/:id", faqController.delete);

// Export the express.Router() instance
module.exports = router;