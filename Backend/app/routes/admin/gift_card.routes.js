const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const querystring = require('querystring');
const multer = require('multer');
const giftCardController = require('gift_card/controllers/gift_card.controller');
const fs = require('fs');


const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/gift_card")) {
            fs.mkdirSync("./public/uploads/gift_card");
        }

        callback(null, "./public/uploads/gift_card");

    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

const request_param = multer();


namedRouter.all('/gift-card*', auth.authenticate);


namedRouter.get("gift-card.list", '/gift-card/list', giftCardController.list);

namedRouter.post("gift-card.getall", '/gift-card/getall', async (req, res) => {
    try {
        const success = await giftCardController.getAll(req, res);
        res.send({
            "meta": success.meta,
            "data": success.data
        });
    } catch (error) {
        res.status(error.status).send(error);
    }
});

namedRouter.get("gift-card.create", '/gift-card/create', giftCardController.create)

namedRouter.post("gift-card.insert", '/gift-card/insert', uploadFile.any(), giftCardController.insert);

namedRouter.get("gift-card.edit", '/gift-card/edit/:id', giftCardController.edit)

namedRouter.post("gift-card.update", '/gift-card/update', uploadFile.any(), giftCardController.update);

namedRouter.get("gift-card.statusChange", '/gift-card/status-change/:id', request_param.any(), giftCardController.statusChange);

namedRouter.get("gift-card.delete", "/gift-card/delete/:id", giftCardController.delete);



// Export the express.Router() instance
module.exports = router;