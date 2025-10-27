const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const aboutUsController = require('../../modules/aboutUs/controllers/aboutUs.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/aboutUs")) {
            fs.mkdirSync("./public/uploads/aboutUs");
        }
        
        callback(null, "./public/uploads/aboutUs");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

//authentication section of about us
namedRouter.all('/about-us*', auth.authenticate);

// admin about us list route

namedRouter.post("about-us.getall", '/about-us/getall', async (req, res) => {
    try {
        const success = await aboutUsController.getAll(req, res);
        res.send({"meta": success.meta, "data": success.data});
    } catch (error) {
        res.status(error.status).send(error);
    }
});
// namedRouter.get("admin.about-us.list", '/about-us/list',aboutUsController.list);
namedRouter.get("about-us.edit", '/about-us/edit',aboutUsController.edit);
namedRouter.post("about-us.update", '/about-us/update',uploadFile.any(),aboutUsController.update);




//Export the express.Router() instance
module.exports = router;