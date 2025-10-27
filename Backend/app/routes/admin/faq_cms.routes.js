const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const querystring = require('querystring');
const multer = require('multer');
const faqCmsController = require('../../modules/faq_cms/controllers/faq_cms.controller');
const fs = require('fs');

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/user")) {
            fs.mkdirSync("./public/uploads/user");
        }
        if (!fs.existsSync("./public/uploads/user/profile_pic")) {
            fs.mkdirSync("./public/uploads/user/profile_pic");
        }
        callback(null, "./public/uploads/user/profile_pic");

    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});
const request_param = multer();

/* faq-cms Authentication route */
namedRouter.all('/faq-cms*', auth.authenticate);

/* faq-cms List Page */
namedRouter.get("faq-cms.list", '/faq-cms/list', faqCmsController.list);

/* Get All faq-cms */
namedRouter.post("faq-cms.getall", '/faq-cms/getall', async (req, res) => {
    try {
        const success = await faqCmsController.getAll(req, res);
        res.send({
            "meta": success.meta,
            "data": success.data
        });
    } catch (error) {
        res.status(error.status).send(error);
    }
});

namedRouter.get("faq-cms.create", '/faq-cms/create', faqCmsController.create)

/* faq-cms Insert */
namedRouter.post("faq-cms.insert", '/faq-cms/insert', request_param.any(),faqCmsController.insert);

namedRouter.get("faq-cms.edit", '/faq-cms/edit/:id', faqCmsController.edit)

/*Update faq-cms details*/
namedRouter.post("faq-cms.update", '/faq-cms/update',request_param.any(),faqCmsController.update);


/* faq-cms status change*/
namedRouter.get("faq-cms.statusChange", '/faq-cms/status-change/:id', request_param.any(), faqCmsController.statusChange);

/* faq-cms Delete Route */
namedRouter.get("faq-cms.delete", "/faq-cms/delete/:id", faqCmsController.delete);

// Export the express.Router() instance
module.exports = router;