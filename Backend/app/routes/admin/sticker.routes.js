const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const stickerController = require('../../modules/sticker/controllers/sticker.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/sticker")) {
            fs.mkdirSync("./public/uploads/sticker");
        }

        callback(null, "./public/uploads/sticker");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

//authentication section of sticker
namedRouter.all('/sticker*', auth.authenticate);

// admin sticker list route
namedRouter.post("sticker.getall", '/sticker/getall', async (req, res) => {
    try {
        const success = await stickerController.getAll(req, res);
        res.send({ "meta": success.meta, "data": success.data });
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("sticker.list", '/sticker/list', stickerController.list);
namedRouter.get("sticker.create", '/sticker/create', stickerController.create);
namedRouter.post("sticker.insert", '/sticker/insert', uploadFile.any(), stickerController.insert);
namedRouter.get("sticker.edit", '/sticker/edit/:id', stickerController.edit);
namedRouter.post("sticker.update", '/sticker/update', uploadFile.any(), stickerController.update);
namedRouter.get("sticker.statusChange", '/sticker/status-change/:id', uploadFile.any(), stickerController.statusChange);
namedRouter.get("sticker.delete", "/sticker/delete/:id", stickerController.delete);



//Export the express.Router() instance

module.exports = router;