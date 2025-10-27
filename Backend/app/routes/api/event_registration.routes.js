const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const eventRegistrationController = require("webservices/event_registration.controller");
const multer = require('multer');
const fs = require('fs');

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/event_registration")) {
            fs.mkdirSync("./public/uploads/event_registration");
        }

        callback(null, "./public/uploads/event_registration");

    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

const request_param = multer();


namedRouter.post('api.eventregistration.add', '/eventregistration/add', uploadFile.any(),  eventRegistrationController.addEventRegistration);
namedRouter.get('api.eventregistration.list', '/eventregistration/list/:user_id', request_param.any(), eventRegistrationController.getEventRegistration);
namedRouter.get('api.eventregistration.details', '/eventregistration/details/:id', request_param.any(), eventRegistrationController.getEventRegistrationDetails);



module.exports = router;