const express = require('express');

const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const csvController = require("../../modules/webservices/upload_csv.controller");
const multer = require('multer');
const fs = require('fs');
const UserValidationHandler = require("../../modules/user/validations/user-validation")
const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/upload-csv")) {
            fs.mkdirSync("./public/uploads/upload-csv");
        }
        callback(null, "./public/uploads/upload-csv");

    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});
const uploadFile = multer({
    storage: Storage
});
const request_param = multer();

namedRouter.all('/upload-json/create*', auth.authenticateAPI);
/**
 * @swagger
 * /upload-json/create:
 *   post:
 *     summary: Upload JSON Data containing user contacts
 *     tags:
 *       - User Contact
 *     consumes:
 *       - application/json
 *     parameters:
 *       - name: jsonData
 *         in: body
 *         description: JSON data containing user contacts (name, email, and phone number)
 *         required: true
 *         schema:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               number:
 *                 type: string
 *     responses:
 *       200:
 *         description: JSON data processed successfully!
 *         schema:
 *           type: object
 *           properties:
 *             message:
 *               type: string
 *               example: JSON data processed and saved to file
 *             filePath:
 *               type: string
 *               example: /path/to/processed/contacts-2024-11-11-16-47-39.json
 *       400:
 *         description: Bad Request
 *       403:
 *         description: Account already exists
 *       399:
 *         description: User email is not verified! Kindly proceed to the email verification
 *       500:
 *         description: Server Error
 */


namedRouter.post('api.upload-json.create', '/upload-json/create', uploadFile.any(), csvController.insertJson);


module.exports = router;