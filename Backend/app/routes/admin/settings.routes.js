const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const settingsController = require('../../modules/settings/controllers/settings.controller');
const fs = require('fs');
const multer = require('multer');

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/settings")) {
            fs.mkdirSync("./public/uploads/settings");
        }

        callback(null, "./public/uploads/settings");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

const request_param = multer();


//authentication section of admin-settings
namedRouter.all('/settings*', auth.authenticate);

namedRouter.get("settings.edit", '/settings/edit', settingsController.edit);

namedRouter.post("settings.update", '/settings/update', uploadFile.any(), settingsController.update);



//Export the express.Router() instance
module.exports = router;