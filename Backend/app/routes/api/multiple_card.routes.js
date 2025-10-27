const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const multipleCardController = require("webservices/multiple_card.controller");
const multer = require('multer');
const fs = require('fs');

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/multiple_card")) {
            fs.mkdirSync("./public/uploads/multiple_card");
        }

        callback(null, "./public/uploads/multiple_card");

    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

const request_param = multer();


namedRouter.all('/multiple-card*', auth.authenticateAPI);



namedRouter.post('api.multiple-card.envelope.add', '/multiple-card/envelope/add', request_param.any(), multipleCardController.addCardEnvelopeMultiple);



namedRouter.post('api.multiple-card.envelope.add.sticker', '/multiple-card/envelope/add-sticker', request_param.any(), multipleCardController.addEnvelopeStickerMultiple);



namedRouter.post('api.multiple-card.background.add', '/multiple-card/background/add', request_param.any(), multipleCardController.addCardBackgroundMultiple);



namedRouter.post('api.multiple-card.envelope.delete', '/multiple-card/envelope/delete', request_param.any(), multipleCardController.deleteCardEnvelopeMultiple);



namedRouter.post('api.multiple-card.add.editor.response', '/multiple-card/add/editor-response', uploadFile.any(), multipleCardController.addUpdateEditorResponse);



module.exports = router;