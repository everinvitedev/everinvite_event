const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const themeController = require('../../modules/theme/controllers/theme.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/theme")) {
            fs.mkdirSync("./public/uploads/theme");
        }
        
        callback(null, "./public/uploads/theme");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

//authentication section of theme
namedRouter.all('/theme*', auth.authenticate);

// admin theme list route

namedRouter.post("theme.getall", '/theme/getall', async (req, res) => {
    try {
        const success = await themeController.getAll(req, res);
        res.send({"meta": success.meta, "data": success.data});
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("theme.list", '/theme/list',themeController.list);
namedRouter.get("theme.create", '/theme/create', themeController.create);
namedRouter.post("theme.insert", '/theme/insert', uploadFile.any(), themeController.insert);
namedRouter.get("theme.edit", '/theme/edit/:id',themeController.edit);
namedRouter.post("theme.update", '/theme/update',uploadFile.any(),themeController.update);
namedRouter.get("theme.statusChange", '/theme/status-change/:id', request_param.any(), themeController.statusChange);
namedRouter.get("theme.delete", "/theme/delete/:id", themeController.delete);



//Export the express.Router() instance
module.exports = router;