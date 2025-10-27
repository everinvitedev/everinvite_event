const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const colorController = require('../../modules/color/controllers/color.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/color")) {
            fs.mkdirSync("./public/uploads/color");
        }
        
        callback(null, "./public/uploads/color");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

//authentication section of color
namedRouter.all('/color*', auth.authenticate);

// admin color list route

namedRouter.post("color.getall", '/color/getall', async (req, res) => {
    try {
        const success = await colorController.getAll(req, res);
        res.send({"meta": success.meta, "data": success.data});
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("color.list", '/color/list',colorController.list);
namedRouter.get("color.create", '/color/create', colorController.create);
namedRouter.post("color.insert", '/color/insert', uploadFile.any(), colorController.insert);
namedRouter.get("color.edit", '/color/edit/:id',colorController.edit);
namedRouter.post("color.update", '/color/update',uploadFile.any(),colorController.update);
namedRouter.get("color.statusChange", '/color/status-change/:id', uploadFile.any(), colorController.statusChange);
namedRouter.get("color.delete", "/color/delete/:id", colorController.delete);



//Export the express.Router() instance
module.exports = router;