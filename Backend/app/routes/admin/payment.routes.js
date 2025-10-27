const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const paymentController = require('payment/controllers/payment.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();


//authentication section of subCategory
namedRouter.all('/payment*', auth.authenticate);

// admin subCategory list route

namedRouter.post("payment.getall", '/payment/getall', async (req, res) => {
    try {
        const success = await paymentController.getAll(req, res);
        res.send({"meta": success.meta, "data": success.data});
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("payment.list", '/payment/list',paymentController.list);
// namedRouter.get("payment.create", '/payment/create', paymentController.create);
// namedRouter.post("payment.insert", '/payment/insert', request_param.any(), paymentController.insert);
// namedRouter.get("payment.edit", '/payment/edit/:id',paymentController.edit);
// namedRouter.post("payment.update", '/payment/update',request_param.any(),paymentController.update);
// namedRouter.get("payment.statusChange", '/payment/status-change/:id', request_param.any(), paymentController.statusChange);
// namedRouter.get("payment.delete", "/payment/delete/:id", paymentController.delete);

// Export the express.Router() instance
module.exports = router;