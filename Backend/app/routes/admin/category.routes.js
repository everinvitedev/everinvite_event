const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const categoryController = require('category/controllers/category.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/category")) {
            fs.mkdirSync("./public/uploads/category");
        }
        
        callback(null, "./public/uploads/category");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

//authentication section of category
namedRouter.all('/category*', auth.authenticate);

// admin category list route

namedRouter.post("category.getall", '/category/getall', async (req, res) => {
    try {
        const success = await categoryController.getAll(req, res);
        res.send({"meta": success.meta, "data": success.data});
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("category.list", '/category/list',categoryController.list);
namedRouter.get("category.create", '/category/create', categoryController.create);
namedRouter.post("category.insert", '/category/insert', uploadFile.any(), categoryController.insert);
namedRouter.get("category.edit", '/category/edit/:id',categoryController.edit);
namedRouter.post("category.update", '/category/update',uploadFile.any(),categoryController.update);
namedRouter.get("category.statusChange", '/category/status-change/:id', uploadFile.any(), categoryController.statusChange);
namedRouter.get("category.delete", "/category/delete/:id", categoryController.delete);





//Export the express.Router() instance
module.exports = router;