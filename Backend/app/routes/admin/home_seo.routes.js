const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const homeSeoController = require('home/controllers/home_seo.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/home_seo")) {
            fs.mkdirSync("./public/uploads/home_seo");
        }

        callback(null, "./public/uploads/home_seo");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({ storage: Storage });

namedRouter.all('/home-seo*', auth.authenticate);

namedRouter.get("home-seo.edit", '/home-seo/edit', homeSeoController.edit);

namedRouter.post("home-seo.update", '/home-seo/update', uploadFile.any(), homeSeoController.update);


//Export the express.Router() instance
module.exports = router;