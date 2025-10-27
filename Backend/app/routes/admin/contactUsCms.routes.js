const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const contactUsCmsController = require('contactUsCms/controllers/contactUsCms.controller');
const multer = require('multer');
const fs = require("fs");


const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
		if (!fs.existsSync("./public/uploads/contact-us")) {
			fs.mkdirSync("./public/uploads/contact-us");
		}
        callback(null, "./public/uploads/contact-us");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({ storage: Storage });

const request_param = multer(); 


namedRouter.all('/contact-us-cms*', auth.authenticate);

namedRouter.get("contact-us-cms.edit", '/contact-us-cms/edit', contactUsCmsController.edit); 

namedRouter.post("contact-us-cms.update", '/contact-us-cms/update', uploadFile.any(), contactUsCmsController.update);



module.exports = router;