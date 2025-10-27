const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const textureController = require('../../modules/texture/controllers/texture.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/texture")) {
            fs.mkdirSync("./public/uploads/texture");
        }

        callback(null, "./public/uploads/texture");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});


namedRouter.all('/texture*', auth.authenticate);

namedRouter.post("texture.getall", '/texture/getall', async (req, res) => {
    try {
        const success = await textureController.getAll(req, res);
        res.send({ "meta": success.meta, "data": success.data });
    } catch (error) {
        res.status(error.status).send(error);
    }
});

namedRouter.get("texture.list", '/texture/list', textureController.list);
namedRouter.get("texture.create", '/texture/create', textureController.create);
namedRouter.post("texture.insert", '/texture/insert', uploadFile.any(), textureController.insert);
namedRouter.get("texture.edit", '/texture/edit/:id', textureController.edit);
namedRouter.post("texture.update", '/texture/update', uploadFile.any(), textureController.update);
namedRouter.get("texture.statusChange", '/texture/status-change/:id', uploadFile.any(), textureController.statusChange);
namedRouter.get("texture.delete", "/texture/delete/:id", textureController.delete);



module.exports = router;