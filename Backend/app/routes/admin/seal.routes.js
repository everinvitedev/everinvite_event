const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const sealController = require('../../modules/seal/controllers/seal.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/seal")) {
            fs.mkdirSync("./public/uploads/seal");
        }

        callback(null, "./public/uploads/seal");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage,
    fileFilter: function (req, file, cb) {
        const validMimeTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        if (!validMimeTypes.includes(file.mimetype)) {
            req.fileValidationError = 'Only support jpeg, jpg, or png file types.';
            return cb(new Error(req.fileValidationError), false); // Pass the error to cb
        }
        cb(null, true); // If the file type is valid
    }
});


//authentication section of seal
namedRouter.all('/seal*', auth.authenticate);

// admin seal list route

namedRouter.post("seal.getall", '/seal/getall', async (req, res) => {
    try {
        const success = await sealController.getAll(req, res);
        res.send({ "meta": success.meta, "data": success.data });
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("seal.list", '/seal/list', sealController.list);
namedRouter.get("seal.create", '/seal/create', sealController.create);
namedRouter.post("seal.insert", '/seal/insert', uploadFile.any(), sealController.insert);
namedRouter.get("seal.edit", '/seal/edit/:id', sealController.edit);
namedRouter.post("seal.update", '/seal/update', uploadFile.any(), sealController.update);
namedRouter.get("seal.statusChange", '/seal/status-change/:id', uploadFile.any(), sealController.statusChange);
namedRouter.get("seal.delete", "/seal/delete/:id", sealController.delete);



//Export the express.Router() instance
module.exports = router;