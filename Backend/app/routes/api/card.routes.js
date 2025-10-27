const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const cardController = require("webservices/card.controller");
const multer = require('multer');
const fs = require('fs');

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/upload_your_own")) {
            fs.mkdirSync("./public/uploads/upload_your_own");
        }

        callback(null, "./public/uploads/upload_your_own");

    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

const request_param = multer();


namedRouter.post('api.card.envelope.details', '/card/envelope-details', request_param.any(), cardController.cardEnvelopeDetails);



namedRouter.all('/card*', auth.authenticateAPI);


namedRouter.post('api.card.envelope.delete', '/card/envelope/delete', request_param.any(), cardController.deleteCardEnvelope);



// namedRouter.post('api.card.design.add', '/card/design/add', request_param.any(), cardController.addCardDesign);





namedRouter.post('api.card.envelope.add', '/card/envelope/add', request_param.any(), cardController.addCardEnvelope);





namedRouter.post('api.card.envelope.update.global.message', '/card/envelope/update-global-message', request_param.any(), cardController.updateCardEnvelopeMessage);






namedRouter.post('api.card.envelope.add.sticker', '/card/envelope/add-sticker', request_param.any(), cardController.addEnvelopeSticker);






namedRouter.post('api.card.background.add', '/card/background/add', request_param.any(), cardController.addCardBackground);






namedRouter.post('api.card.envelope.event.add', '/card/envelope/event-add', request_param.any(), cardController.addCardEnvelopeEvent);



namedRouter.post('api.card.envelope.event.cancel', '/card/envelope/event-cancel', request_param.any(), cardController.cancelCardEnvelopeEvent);





namedRouter.post('api.card.envelope.question.add', '/card/envelope/question-add', request_param.any(), cardController.addCardEnvelopeQuestion);





namedRouter.get('api.card.envelope.question.list', '/card/envelope/question-list', request_param.any(), cardController.listCardEnvelopeQuestion);




namedRouter.delete('api.card.envelope.question.delete', '/card/envelope/question-delete/:id', request_param.any(), cardController.deleteCardEnvelopeQuestion);





namedRouter.post('api.card.event.save.attendees', '/card/event/save-attendees', request_param.any(), cardController.addEventAttendees);



namedRouter.post('api.card.event.update.attendees', '/card/event/update-attendees', request_param.any(), cardController.updateEventAttendees);


namedRouter.post('api.card.event.attending.status', '/card/event/attending-status', request_param.any(), cardController.getAttendingStatus);


namedRouter.post('api.card.event.save.question.response', '/card/event/save-question/response', request_param.any(), cardController.saveQuestionResponse);


namedRouter.post('api.card.event.update.question.response', '/card/event/update-question/response', request_param.any(), cardController.updateQuestionResponse);


namedRouter.get('api.card.envelope.event.list', '/card/envelope/event-list', request_param.any(), cardController.listCardEnvelopeEvent);



namedRouter.get('api.card.envelope.event.details', '/card/envelope/event-details/:id', request_param.any(), cardController.detailsCardEnvelopeEvent);




namedRouter.get('api.card.envelope.event.attend.list', '/card/envelope/event/attend/list', request_param.any(), cardController.listEventAttendees);



namedRouter.get('api.card.envelope.event.user.details', '/card/envelope/event/user/details', request_param.any(), cardController.detailsEventAttendees);



namedRouter.post('api.card.add.upload.your.own', '/card/add/upload-your-own', uploadFile.any(), cardController.saveUploadYourOwn);


module.exports = router;