
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const roleRepo = require("role/repositories/role.repository");
const userRepo = require("user/repositories/user.repository");
const stickerRepo = require("sticker/repositories/sticker.repository");
const stickerModel = require("sticker/models/sticker.model");


class StickerController {
    constructor() { }


    async list(req, res) {
        try {
            const token = req.headers['x-access-token'] || req.headers['token'];
            if (token) {
                const decoded = jwt.verify((req.headers['x-access-token']), config.auth.jwtSecret);
                const userId = decoded.id;

                let adminRole = await roleRepo.getByField({ "role": "admin" });
                let adminUser = await userRepo.getByField({ 'role': mongoose.Types.ObjectId(adminRole._id), 'isDeleted': false });
                let loggedInUser = await userRepo.getByField({ '_id': mongoose.Types.ObjectId(userId), 'isDeleted': false });

                let subAdminRole = await roleRepo.getByField({ role: "sub_admin" });
                let subAdminUsers = await userRepo.getAllByField({ 'role': mongoose.Types.ObjectId(subAdminRole._id), 'isDeleted': false });
                let subAdminIds = subAdminUsers.map(user => user._id);

                let allowedUserIds = [adminUser._id, loggedInUser._id, ...subAdminIds];

                let getList = await stickerModel.aggregate([
                    {
                        $match: { 'added_by_user_id': { $in: allowedUserIds }, 'status': "Active", 'isDeleted': false }
                    },
                    {
                        $sort: { 'updatedAt': -1 }
                    }
                ]);

                if (getList) {
                    return requestHandler.sendSuccess(res, "Stickers list fetched successfully")(getList);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to fetch stickers list at this moment!" });
                }
            } else {
                let adminRole = await roleRepo.getByField({ "role": "admin" });
                let adminUser = await userRepo.getByField({ 'role': mongoose.Types.ObjectId(adminRole._id), 'isDeleted': false });

                let subAdminRole = await roleRepo.getByField({ role: "sub_admin" });
                let subAdminUsers = await userRepo.getAllByField({ 'role': mongoose.Types.ObjectId(subAdminRole._id), 'isDeleted': false });
                let subAdminIds = subAdminUsers.map(user => user._id);

                let allowedUserIds = [adminUser._id, ...subAdminIds];

                let getList = await stickerRepo.getAllByField({ "added_by_user_id": { $in: allowedUserIds }, "status": "Active", "isDeleted": false });

                if (getList) {
                    return requestHandler.sendSuccess(res, "Stickers list fetched successfully")(getList);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to fetch stickers list at this moment!" });
                }
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };





    /* @Method: addSticker
    // @Description: Add a Sticker
    */
    async addSticker(req, res) {
        try {
            let loggedInUser = await userRepo.getByField({ '_id': mongoose.Types.ObjectId(req.user._id), 'isDeleted': false });

            req.body.added_by_user_id = loggedInUser._id;

            if (req.files && req.files.length) {
                for (let file of req.files) {
                    req.body[file.fieldname] = file.filename;
                }
            }

            let saveSticker = await stickerRepo.save(req.body);

            if (!_.isEmpty(saveSticker) && saveSticker._id) {
                return requestHandler.sendSuccess(res, "Sticker added successfully")(saveSticker);
            } else {
                return requestHandler.sendError(req, res, { status: 400, message: "Unable to add sticker at this moment!" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };

};


module.exports = new StickerController();