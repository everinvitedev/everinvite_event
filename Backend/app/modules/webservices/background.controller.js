const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const fs = require('fs');
const jwt = require('jsonwebtoken');
const roleRepo = require("role/repositories/role.repository");
const userRepo = require("user/repositories/user.repository");
const backgroundRepo = require("background/repositories/background.repository");
const backgroundModel = require("background/models/background.model");



class BackgroundController {
    constructor() { }


    /* @Method: list
    // @Description: Background list
    */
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

                let getList = await backgroundModel.aggregate([
                    {
                        $match: { 'added_by_user_id': { $in: allowedUserIds }, 'status': 'Active', 'isDeleted': false }
                    },
                    {
                        $sort: { 'updatedAt': -1 }
                    }
                ]);
                if (!_.isEmpty(getList)) {
                    return requestHandler.sendSuccess(res, "Background list fetched successfully")(getList);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Unable to fetch background list!" });
                }
            } else {
                let adminRole = await roleRepo.getByField({ "role": "admin" });
                let adminUser = await userRepo.getByField({ 'role': mongoose.Types.ObjectId(adminRole._id), 'isDeleted': false });

                let subAdminRole = await roleRepo.getByField({ role: "sub_admin" });
                let subAdminUsers = await userRepo.getAllByField({ 'role': mongoose.Types.ObjectId(subAdminRole._id), 'isDeleted': false });
                let subAdminIds = subAdminUsers.map(user => user._id);

                let allowedUserIds = [adminUser._id, ...subAdminIds];

                let getList = await backgroundRepo.getAllByField({ "added_by_user_id": { $in: allowedUserIds }, "status": "Active", "isDeleted": false });

                if (!_.isEmpty(getList)) {
                    return requestHandler.sendSuccess(res, "Background list fetched successfully")(getList);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Unable to fetch background list!" });
                }
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };

};

module.exports = new BackgroundController();