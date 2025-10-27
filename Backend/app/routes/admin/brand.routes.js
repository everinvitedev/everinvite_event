const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const brandController = require('../../modules/brand/controllers/brand.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/brand")) {
            fs.mkdirSync("./public/uploads/brand");
        }
        
        callback(null, "./public/uploads/brand");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

//authentication section of brand
namedRouter.all('/brand*', auth.authenticate);

// admin brand list route

namedRouter.post("brand.getall", '/brand/getall', async (req, res) => {
    try {
        const success = await brandController.getAll(req, res);
        res.send({"meta": success.meta, "data": success.data});
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("brand.list", '/brand/list',brandController.list);
namedRouter.get("brand.create", '/brand/create', brandController.create);
namedRouter.post("brand.insert", '/brand/insert', uploadFile.any(), brandController.insert);
namedRouter.get("brand.edit", '/brand/edit/:id',brandController.edit);
namedRouter.post("brand.update", '/brand/update',uploadFile.any(),brandController.update);
namedRouter.get("brand.statusChange", '/brand/status-change/:id', uploadFile.any(), brandController.statusChange);
namedRouter.get("brand.delete", "/brand/delete/:id", brandController.delete);



//Export the express.Router() instance
module.exports = router;