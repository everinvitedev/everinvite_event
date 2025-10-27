const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const subCategoryController = require('sub_category/controllers/sub_category.controller');
const fs = require('fs');
const multer = require('multer');
const request_param = multer();

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/subCategory")) {
            fs.mkdirSync("./public/uploads/subCategory");
        }
        
        callback(null, "./public/uploads/subCategory");
    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});

const uploadFile = multer({
    storage: Storage
});

//authentication section of subCategory
namedRouter.all('/sub_category*', auth.authenticate);

// admin subCategory list route

namedRouter.post("sub_category.getall", '/sub_category/getall', async (req, res) => {
    try {
        const success = await subCategoryController.getAll(req, res);
        res.send({"meta": success.meta, "data": success.data});
    } catch (error) {
        res.status(error.status).send(error);
    }
});
namedRouter.get("sub_category.list", '/sub_category/list',subCategoryController.list);
namedRouter.get("sub_category.create", '/sub_category/create', subCategoryController.create);
namedRouter.post("sub_category.insert", '/sub_category/insert', uploadFile.any(), subCategoryController.insert);
namedRouter.get("sub_category.edit", '/sub_category/edit/:id',subCategoryController.edit);
namedRouter.post("sub_category.update", '/sub_category/update',uploadFile.any(),subCategoryController.update);
namedRouter.get("sub_category.statusChange", '/sub_category/status-change/:id', uploadFile.any(), subCategoryController.statusChange);
namedRouter.get("sub_category.delete", "/sub_category/delete/:id", subCategoryController.delete);


// Route For calling ajax 
namedRouter.get("sub_category.under.category", "/sub_category/under/category/:category_id", subCategoryController.listUnderCategory);





//Export the express.Router() instance
module.exports = router;