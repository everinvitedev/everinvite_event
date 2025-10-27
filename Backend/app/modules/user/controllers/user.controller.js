const mongoose = require('mongoose');
const User = require('../models/user.model');
const userRepo = require('../repositories/user.repository');
const roleRepo = require('../../role/repositories/role.repository');
const templateRepo = require("../../card_template_management/repositories/card_template_management.repository");
const contactUsRepo = require('contactUs/repositories/contactUs.repository');
const faqRepo = require('faq/repositories/faq.repository');
const envelopeRepo = require('envelope/repositories/envelope.repository');
const linerRepo = require("liners/repositories/liners.repository.js");
const sealRepo = require("seal/repositories/seal.repository");
const stampRepo = require("stamp/repositories/stamp.repository.js");
const stickerRepo = require("sticker/repositories/sticker.repository.js");
const textureRepo = require("texture/repositories/texture.repository.js");
const backgroundRepo = require("background/repositories/background.repository.js");
const colorRepo = require("color/repositories/color.repository");
const brandRepo = require("brand/repositories/brand.repository");
const themeRepo = require("theme/repositories/theme.repository");
const showOnlyRepo = require("show_only/repositories/show_only.repository");
const categoryRepo = require("category/repositories/category.repository");
const b2bPartnersRepo = require('b2b_partners/repositories/b2b_partners.repository');
const userActivityTimelinesRepo = require('../../userActivityTimelines/repositories/userActivityTimelines.repository');
const userDevicesRepo = require('../../user_devices/repositories/user_devices.repository');
const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const moment = require('moment');
const Utils = require('../../../helper/utils');
userDevicesRepo.bulkDelete({ isDeleted: false });

class UserController {
    constructor() {
        this.users = [];
    }

    /* @Method: login
    // @Description: user Login Render
    */
    async login(req, res) {
        try {
            if (req.session && req.session.token) {
                res.redirect(namedRouter.urlFor('user.dashboard'));
            } else {
                res.render('user/views/login.ejs');
            }
        } catch (e) {
            throw e;
        }
    };

    /* @Method: signin
    // @Description: user Login
    */
    async signin(req, res) {
        try {
            req.body.email = req.body.email.trim().toLowerCase();
            let roles = await roleRepo.getDistinctDocument('_id', { rolegroup: "backend", isDeleted: false });
            req.body.roles = roles;
            let userData = await userRepo.fineOneWithRole(req.body);
            if (userData.status == 500) {
                req.flash('error', userData.message);
                return res.redirect(namedRouter.urlFor('user.login'));
            }
            let user = userData.data;
            if (user.status == 'Inactive') {
                req.flash('error', "Account was set inactive by the Administrator");
                return res.redirect(namedRouter.urlFor('user.login'));
            } else
                if (user.status == 'Banned') {
                    req.flash('error', "Account was Banned by the Administrator");
                    return res.redirect(namedRouter.urlFor('user.login'));
                } else
                    if (!_.isEmpty(user.role)) {
                        const payload = {
                            id: user._id
                        };

                        let token = jwt.sign(payload, config.auth.jwtSecret, {
                            expiresIn: config.auth.jwt_expiresin.toString() // token expiration time
                        });

                        req.session.token = token;
                        req.user = user;

                        req.flash('success', "You have successfully logged in");
                        return res.redirect(namedRouter.urlFor('user.dashboard'));
                    } else {
                        req.flash('error', 'Authentication failed. You are not a valid user.');
                        return res.redirect(namedRouter.urlFor('user.login'));
                    }
        } catch (e) {
            console.log(e)
            throw e;
        }
    };

    /*  @Method: insert
        @Description: save User
   */
    async insert(req, res) {
        try {

            let roleDetails = await roleRepo.getByField({ role: "user" });
            if (!_.isEmpty(roleDetails)) {
                req.body.role = roleDetails._id;
            }
            const newUser = new User();
            let random_pass = Math.random().toString(36).substr(2, 9);
            const readable_pass = random_pass;
            random_pass = newUser.generateHash(random_pass);
            req.body.email = req.body.email.trim().toLowerCase();
            var chk = { isDeleted: false, email: req.body.email };
            let checkEmail = await userRepo.getByField(chk);
            if (!_.isEmpty(checkEmail)) {
                req.flash('error', "Sorry, account already exist with this email.");
                res.redirect(namedRouter.urlFor('admin.user.listing'));
            } else {
                if (req.files && req.files.length) {
                    for (let file of req.files) {
                        req.body[file.fieldname] = file.filename;
                    }
                }
                if (req.body.fullName) {
                    const fullNameParts = req.body.fullName.trim().split(' ');
                    req.body.first_name = fullNameParts[0];
                    req.body.last_name = fullNameParts.slice(1).join(' ');
                }
                let saveUser = await userRepo.save(req.body);
                if (_.isObject(saveUser) && saveUser._id) {
                    utils.saveUserActivity({
                        userId: saveUser._id,
                        title: 'Account Created!',
                        description: (req.user.full_name ? req.user.full_name : req.user.first_name + ' ' + req.user.last_name) + ' has created User account.',
                    });
                    let emailData = { name: saveUser.first_name, email: saveUser.email, password: readable_pass };
                    await mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, saveUser.email, `Registration Successful || ${project_name}`, 'user-registration', emailData);
                    req.flash('success', 'Account created successfully');
                    res.redirect(namedRouter.urlFor('admin.user.listing'));
                } else {
                    req.flash('error', "Failed to create new account");
                    res.redirect(namedRouter.urlFor('admin.user.listing'));
                }
            }
        } catch (e) {
            console.log(e.message);
            req.flash('error', e.message);
            //res.status(500).send({message: error.message});
            res.redirect(namedRouter.urlFor('admin.user.listing'));
        }
    };


    /* @Method: list
    // @Description: To get all the User from DB
    */
    async list(req, res) {
        try {
            let status = '';
            if (req.query.status) {
                status = req.query.status;
            }
            let userRole = await roleRepo.getByField({ role: "user" });
            let totalUsers = await userRepo.getUserCountByParam({ isDeleted: false, role: userRole._id, parent_id: null });
            let inactiveUsers = await userRepo.getUserCountByParam({ isDeleted: false, status: 'Inactive', role: userRole._id, parent_id: null });
            let activeUsers = await userRepo.getUserCountByParam({ isDeleted: false, status: 'Active', role: userRole._id, parent_id: null });
            let bannedUsers = await userRepo.getUserCountByParam({ isDeleted: false, status: 'Banned', role: userRole._id, parent_id: null });;
            res.render('user/views/list.ejs', {
                page_name: 'user-management',
                page_title: 'User Management',
                user: req.user,
                status,
                stats: {
                    totalUsers,
                    inactiveUsers,
                    activeUsers,
                    bannedUsers
                }
            });
        } catch (e) {
            return res.status(500).send({
                message: e.message
            });
        }
    };


    /* @Method: getAllUser
    // @Description: To get all the User from DB
    */
    async getAllUser(req, res) {
        try {
            let start = parseInt(req.body.start);
            let length = parseInt(req.body.length);
            let currentPage = 1;
            if (start > 0) {
                currentPage = parseInt((start + length) / length);
            }
            req.body.page = currentPage;
            req.body.role = 'user';
            let user = await userRepo.getAllUsers(req);
            let data = {
                "recordsTotal": user.total,
                "recordsFiltered": user.total,
                "data": user.docs
            };
            return {
                status: 200,
                data: data,
                message: `Data fetched successfully.`
            };
        } catch (e) {
            return {
                status: 500,
                data: [],
                message: e.message
            };
        }
    }

    /**
     * @Method: detail
     * @Description: To get User account detail information
     */
    async detail(req, res) {
        try {
            let details = await userRepo.getById(mongoose.Types.ObjectId(req.params.id));
            let contryList = await Utils.phoneNumberContryCode();

            if (!_.isEmpty(details)) {
                let activities = await userActivityTimelinesRepo.getAllByFieldWithSortAndLimit({ userId: details._id, isDeleted: false }, { createdAt: -1 }, 10);
                res.render('user/views/user-account.ejs', {
                    page_name: 'user-management',
                    page_title: 'Account',
                    user: req.user,
                    response: details,
                    contryList: contryList,
                    activities: activities ? activities : []
                });
            } else {
                req.flash('error', "Sorry User not found!");
                res.redirect(namedRouter.urlFor('admin.user.listing'));
            }
        } catch (e) {
            throw e;
        }
    };

    /**
     * @Method: userSecurity
     * @Description: To get User security information
     */
    async userSecurity(req, res) {
        try {
            let details = await userRepo.getByIdWithUserDevices(mongoose.Types.ObjectId(req.params.id));
            if (!_.isEmpty(details)) {
                res.render('user/views/user-security.ejs', {
                    page_name: 'user-management',
                    page_title: 'Security',
                    user: req.user,
                    response: details
                });
            } else {
                req.flash('error', "Sorry User not found!");
                res.redirect(namedRouter.urlFor('admin.user.listing'));
            }
        } catch (e) {
            throw e;
        }
    };

    /* @Method: resetPassword
    // @Description: user Reset Password
    */
    async resetPassword(req, res) {
        try {
            let user = await userRepo.getById(req.params.id);
            if (user) {
                let random_pass = utils.customOtpGenerate(8);
                let readable_pass = random_pass;
                random_pass = new User().generateHash(random_pass);
                let userUpdate = await userRepo.updateById({
                    "password": random_pass
                }, user._id);
                if (!userUpdate) {
                    req.flash('error', 'Account Not Found.');
                    res.redirect(namedRouter.urlFor('admin.user.listing'));
                } else {
                    utils.saveUserActivity({
                        userId: userUpdate._id,
                        title: 'Account Password Reset!',
                        description: (req.user.full_name ? req.user.full_name : req.user.first_name + ' ' + req.user.last_name) + ' has reset User account password.',
                    });
                    let emailData = { name: user.fullName, password: readable_pass };
                    await mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, user.email, `Reset Password || ${project_name}`, 'admin-user-change-password', emailData);
                    req.flash('success', 'User will receive a new password via email.');
                    res.redirect(namedRouter.urlFor('admin.user.view', { id: user._id }));
                }
            } else {
                req.flash('error', 'Account not found.');
                res.redirect(namedRouter.urlFor('admin.user.listing'));
            }
        } catch (e) {
            return res.status(500).send({
                message: e.message
            });
        }
    };

    /* @Method: delete
    // @Description: user Delete
    */
    async delete(req, res) {
        try {
            let userDelete = await userRepo.updateById({
                "isDeleted": true
            }, req.params.id);
            if (!_.isEmpty(userDelete) && userDelete._id) {
                utils.deleteUserActivity({ userId: userDelete._id });
                req.flash('success', 'Account Deleted Successfully');
                if (userDelete.profile_image) {
                    if (fs.existsSync('./public/uploads/user/profile_pic/' + userDelete.profile_image)) {
                        fs.unlinkSync('./public/uploads/user/profile_pic/' + userDelete.profile_image);
                    }
                }
            } else {
                req.flash('error', 'Failed to delete account');
            }
            res.redirect(namedRouter.urlFor('admin.user.listing'));
        } catch (e) {
            return res.status(500).send({
                message: e.message
            });
        }
    };

    /*
        @Method: statusChange
        @Description: Change The status Of User
    
    */
    async statusChange(req, res) {
        try {
            let userInfo = await userRepo.getById(req.params.id);
            if (!_.isEmpty(userInfo)) {
                let userStatus = req.query.status;
                let userUpdate = await userRepo.updateById({ status: userStatus }, req.params.id);
                if (!_.isEmpty(userUpdate) && userUpdate._id) {
                    utils.saveUserActivity({
                        userId: userUpdate._id,
                        title: 'Account Status Changed!',
                        description: (req.user.full_name ? req.user.full_name : req.user.first_name + ' ' + req.user.last_name) + ' has changed account status from <b>"' + userInfo.status + '"</b> to <b>"' + userStatus + '"</b>.',
                    });
                    req.flash("success", "Account Status Has Been Changed Successfully");
                } else {
                    req.flash('error', "Something went wrong!");
                }
                if (req.query.path) {
                    res.redirect(req.query.path);
                } else {
                    res.redirect(namedRouter.urlFor('admin.user.listing'));
                }
            } else {
                req.flash("error", "Account status has not been changed successfully");
                res.redirect(namedRouter.urlFor("admin.user.listing"));
            }
        } catch (err) {
            throw err;
        }
    };

    /*
        @Method: userUpdatePassword
        @Description: User password change
    */
    async userUpdatePassword(req, res) {
        try {
            let user = await userRepo.getById(req.body.id);
            if (user && user._id) {
                let new_password = new User().generateHash(req.body.newPassword);
                let userUpdate = await userRepo.updateById({
                    "password": new_password
                }, user._id);

                if (userUpdate && userUpdate._id) {
                    utils.saveUserActivity({
                        userId: userUpdate._id,
                        title: 'Account Password Changed!',
                        description: (req.user.full_name ? req.user.full_name : req.user.first_name + ' ' + req.user.last_name) + ' has changed account password.',
                    });
                    let emailData = { name: user.fullName, password: req.body.newPassword };
                    await mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, user.email, `Change Password || ${project_name}`, 'admin-user-change-password', emailData);
                    req.flash('success', "Account password has been changed successfully.");
                } else {
                    req.flash('error', "Failed to update password.");
                }
                res.redirect(namedRouter.urlFor('admin.user.security', { id: user._id }));
            } else {
                req.flash('error', "Something went wrong! No account found.");
                res.redirect(namedRouter.urlFor('admin.user.listing'));
            }
        } catch (e) {
            console.log(e);
            return res.status(500).send({
                message: e.message
            });
        }
    };

    /* @Method: Dashboard
    // @Description: User Dashboard
    */
    async dashboard(req, res) {
        try {
            let greetings_data = await utils.returnGreetings();

            let userRole = await roleRepo.getByField({ role: "user" });
            let totalUsers = await userRepo.getUserCountByParam({ 'isDeleted': false, 'role': userRole._id, 'parent_id': null });

            let totalTemplates = await templateRepo.countDocuments({ 'isDeleted': false });

            let totalContactUs = await contactUsRepo.getDocumentCount({ 'isDeleted': false });

            let totalFAQs = await faqRepo.getDocumentCount({ 'isDeleted': false });

            let b2bPartners = await b2bPartnersRepo.getCount({ 'status': 'Active', 'isDeleted': false });
            let b2bRequests = await b2bPartnersRepo.getCount({ 'status': 'Inactive', 'isDeleted': false });

            let totalEnvelopes = await envelopeRepo.getCount({ 'isDeleted': false });

            let totalSeals = await sealRepo.getCount({ 'isDeleted': false });

            let totalLiners = await linerRepo.getCount({ 'isDeleted': false });

            let totalStamps = await stampRepo.getCount({ 'isDeleted': false });

            let totalSickers = await stickerRepo.getCount({ 'isDeleted': false });

            let totalTextures = await textureRepo.getCount({ 'isDeleted': false });

            let totalBackgrounds = await backgroundRepo.getCount({ 'isDeleted': false });

            let totalColors = await colorRepo.getCount({ 'isDeleted': false });

            let totalBrands = await brandRepo.getCount({ 'isDeleted': false });

            let totalThemes = await themeRepo.getCount({ 'isDeleted': false });

            let totalShowOnlies = await showOnlyRepo.getCount({ 'isDeleted': false });

            /* Html render here */
            res.render('user/views/dashboard.ejs', {
                page_name: 'user-dashboard',
                page_title: 'Dashboard',
                user: req.user,
                totalUsers,
                greetings_data,
                totalTemplates,
                totalContactUs,
                totalFAQs,
                b2bPartners,
                b2bRequests,
                totalEnvelopes,
                totalSeals,
                totalStamps,
                totalLiners,
                totalSickers,
                totalTextures,
                totalBackgrounds,
                totalColors,
                totalBrands,
                totalThemes,
                totalShowOnlies
            });

        } catch (e) {
            return res.status(500).send({ message: e.message });
        }
    };



    /* @Method: Logout
    // @Description: User Logout
    */
    async logout(req, res) {
        try {
            if (req.session.token) {
                let findDevice = await userDevicesRepo.getByField({ access_token: req.session.token, isDeleted: false, userId: req.user._id });
                if (findDevice) {
                    await userDevicesRepo.delete(findDevice._id);
                }
            }

            req.session.destroy(function (err) {
                res.clearCookie('admin_auth');
                res.redirect('/');
            });
        } catch (e) {
            console.log(e);
            res.redirect('/');
        }
    };

    /* @Method: viewmyprofile
    // @Description: To get Admin Profile Info from db
    */
    async viewmyprofile(req, res) {
        try {
            const id = req.params.id;
            let user = await userRepo.getById(id);
            if (!_.isEmpty(user)) {
                res.render('user/views/admin-account.ejs', {
                    page_name: 'admin-settings',
                    page_title: 'Account',
                    user: req.user,
                    response: user
                });
            }
        } catch (e) {
            return res.status(500).send({
                message: e.message
            });
        }
    }

    /* @Method: security
    // @Description: To get Admin Profile Security from db
    */
    async security(req, res) {
        try {
            const id = req.params.id;
            let user = await userRepo.getByIdWithUserDevices(id);
            if (!_.isEmpty(user)) {
                res.render('user/views/admin-security.ejs', {
                    page_name: 'admin-security',
                    page_title: 'Security',
                    user: req.user,
                    response: user,
                    current_token: req.session.token
                });
            }
        } catch (e) {
            return res.status(500).send({
                message: e.message
            });
        }
    }

    /* @Method: revokeUserAccess
    // @Description: To Remove Any User Access from db
    */
    async revokeUserAccess(req, res) {
        try {
            let access_id = mongoose.Types.ObjectId(req.params.access);
            await userDevicesRepo.updateById({ 'expired': true }, access_id);

            req.flash('success', "Account Access Revoked Successfully.");
            if (req.query.path) {
                res.redirect(req.query.path);
            } else {
                res.redirect(namedRouter.urlFor('user.dashboard'));
            }
        } catch (e) {
            console.log(e);
            return res.status(500).send({
                message: e.message
            });
        }
    }

    /**
     * @Method: update
     * @Description: update user information action
     */
    async update(req, res) {
        try {
            let memberDetails = await userRepo.getById(req.body.id)
            if (!req.body?.email?.trim()) {
                req.flash('error', 'Email Should Not Be Empty!');
                res.redirect(namedRouter.urlFor('members.listing', { id: memberDetails?.parent_id }));
            } else {
                req.body.email = req.body.email.trim().toLowerCase();
                let chkEmail = {
                    isDeleted: false,
                    email: { $regex: '^' + req.body.email + '$', $options: 'i' },
                    _id: { $ne: mongoose.Types.ObjectId(req.body.id) }
                };
                let checkEmail = await userRepo.getByField(chkEmail);
                if (!_.isEmpty(checkEmail)) {
                    req.flash('error', "Email already used for another account.");
                    res.redirect(namedRouter.urlFor('admin.user.view', {
                        id: req.body.id
                    }));
                } else {
                    let checkPhone = await userRepo.getByField({ isDeleted: false, email: { $regex: '^' + req.body.phone + '$', $options: 'i' }, _id: { $ne: mongoose.Types.ObjectId(req.body.id) } });
                    if (checkPhone) {
                        req.flash('error', "Contact number already used for another account.");
                        res.redirect(namedRouter.urlFor('admin.user.view', {
                            id: req.body.id
                        }));
                    } else {
                        let accountDetails = await userRepo.getById(req.body.id);
                        if (req.files && req.files.length) {
                            for (let file of req.files) {
                                if (accountDetails && accountDetails[file.fieldname] && fs.existsSync('./public/uploads/user/profile_pic/' + accountDetails[file.fieldname])) {
                                    fs.unlinkSync('./public/uploads/user/profile_pic/' + accountDetails[file.fieldname]);
                                }
                                req.body[file.fieldname] = file.filename;
                            }
                        }
                        req.body = utils.handleNameFields(req.body)
                        /** Only for geolocation */
                        if (req.body.location && req.body.location !== '') {
                            req.body.location = JSON.parse(req.body.location);
                        } else {
                            const { location, ...rest } = req.body;
                            req.body = rest;
                        }
                        let userUpdate = await userRepo.updateById(req.body, mongoose.Types.ObjectId(req.body.id));
                        if (_.isObject(userUpdate) && userUpdate._id) {
                            utils.saveUserActivity({
                                userId: userUpdate._id,
                                title: 'Account Updated!',
                                description: (req.user.full_name ? req.user.full_name : req.user.first_name + ' ' + req.user.last_name) + ' has updated User account.',
                            });
                            req.flash('success', 'User updated successfully.');
                            res.redirect(namedRouter.urlFor('admin.user.view', {
                                id: req.body.id
                            }));

                        } else {
                            req.flash('error', 'Failed to update User account.');
                            res.redirect(namedRouter.urlFor('admin.user.view', {
                                id: req.body.id
                            }));
                        }
                    }

                }
            }


        } catch (e) {
            console.log(e);
            req.flash('error', e.message);
            res.redirect(namedRouter.urlFor('admin.user.view', {
                id: req.body.id
            }));
        }
    };

    /* @Method: updateAdminProfile
    // @Description: Update admin Profile 
    */
    async updateAdminProfile(req, res) {
        try {
            const id = mongoose.Types.ObjectId(req.body.id);
            req.body.email = req.body.email.trim().toLowerCase();
            let userAvail = await userRepo.getByField({ email: { $regex: '^' + req.body.email.trim() + '$', $options: 'i' }, _id: { $ne: id }, isDeleted: false });
            console.log({ userAvail })
            if (userAvail) {
                req.flash('error', "Email address already taken for some other account.");
                res.redirect(namedRouter.urlFor('admin.profile', {
                    id: id
                }));
            } else {
                // let userData = await userRepo.getById(id);

                if (req.files && req.files.length) {
                    for (let file of req.files) {
                        // if (userdata.profile_image && file.fieldname == 'profile_image') {
                        //     if (fs.existsSync('./public/uploads/user/' + userdata.profile_image) && userdata.profile_image) {
                        //         fs.unlinkSync('./public/uploads/user/' + userdata.profile_image);
                        //     }
                        // }

                        req.body[file.fieldname] = file.filename;
                    }
                }
                console.log("Body", req.body)
                req.body.fullName = req.body.first_name.trim() + '' + req.body.last_name.trim
                let userUpdate = await userRepo.updateById(req.body, id);
                console.log({ userUpdate })
                if (!_.isEmpty(userUpdate) && userUpdate._id) {
                    req.flash('success', "Profile updated successfully.");
                    res.redirect(namedRouter.urlFor('user.dashboard'));
                } else {
                    req.flash('error', "Failed to update profile.");
                    res.redirect(namedRouter.urlFor('admin.profile', {
                        id: id
                    }));
                }
            }
        } catch (e) {
            console.log("error-->>", e);
            return res.status(500).send({
                message: e.message
            });
        }
    };

    /*
        @Method: adminUpdatePassword
        @Description: Admin password change
    */
    async adminUpdatePassword(req, res) {
        try {
            let user = await userRepo.getById(req.body.id);
            if (!_.isEmpty(user)) {
                if (!user.validPassword(req.body.old_password, user.password)) {
                    req.flash('error', "Sorry old password mismatched!");
                    res.redirect(namedRouter.urlFor('admin.security', { id: user._id }));
                } else {
                    if (req.body.password != req.body.old_password) {
                        let new_password = new User().generateHash(req.body.password);
                        let userUpdate = await userRepo.updateById({
                            "password": new_password
                        }, user._id);

                        if (userUpdate && userUpdate._id) {
                            req.flash('success', "Your password has been changed successfully.");
                            // res.redirect(namedRouter.urlFor('user.dashboard'));
                            req.session.destroy(function (err) {
                                res.redirect('/');
                            });
                        } else {
                            req.flash('error', "Failed to update password.");
                            res.redirect(namedRouter.urlFor('user.dashboard'));
                        }
                    } else {
                        req.flash('error', "Your New Password And Old Password should not match.");
                        res.redirect(namedRouter.urlFor('admin.security', { id: user._id }));
                    }
                }
            } else {
                req.flash('error', "Something went wrong! No user found.");
                res.redirect(namedRouter.urlFor('admin.security', { id: user._id }));
            }
        } catch (e) {
            return res.status(500).send({
                message: e.message
            });
        }
    };

    /*
        @Method: forgotPassword
        @Description: User forgotPassword
    */
    async forgotPassword(req, res) {
        try {
            req.body.email = req.body.email.trim().toLowerCase().toString();
            let roleDetails = await roleRepo.getByField({ role: "admin" });
            let result = {};
            let user = await User.findOne({ email: { $regex: '^' + req.body.email + '$', $options: 'i' }, role: { $in: [roleDetails._id] } }).exec();
            if (!user) {
                result.status = 500;
                req.flash('error', "Sorry! User not found");
                return res.redirect(namedRouter.urlFor('user.login'));

            } else {
                let random_pass = utils.customOtpGenerate(8)
                let readable_pass = random_pass;
                random_pass = new User().generateHash(random_pass);
                let user_details = await User.findByIdAndUpdate(user._id, { password: random_pass }).exec();

                if (!user_details) {
                    result.status = 500;
                    return res.status(201).send({ "result": result, "message": "User not found", "status": false });
                } else {

                    let emailData = { name: user.first_name, password: readable_pass };
                    let sendMail = await mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, user.email, `Reset Password || ${project_name}`, 'admin-user-change-password', emailData);

                    if (sendMail) {
                        result.status = 200;
                        req.flash('success', "Mail sent to your email address with new password.");
                        res.redirect(namedRouter.urlFor('user.login'));
                        // return res.status(200).send({ "result": result, "message": "Mail sent to your email address with new password", "status": false });
                    } else {
                        result.status = 500;
                        req.flash('error', "Failed to trigger mail");
                        res.redirect(namedRouter.urlFor('user.login'));
                        // return res.status(500).send({ "result": result, "message": "Failed to trigger mail", "status": false });
                    }
                }
            }
        } catch (e) {
            console.log(e);
            return res.status(500).send({ message: e.message });
        }
    };

    /**
     * @method : profileImageRemove
     * @description Profile Image Remove
     */
    async profileImageRemove(req, res) {
        try {
            const checkUser = await userRepo.getById(mongoose.Types.ObjectId(req.body.userId));
            if (checkUser) {
                const deleteImg = checkUser.profile_image
                if (fs.existsSync('./public/uploads/user/profile_pic/' + deleteImg) && deleteImg !== '') {
                    fs.unlinkSync('./public/uploads/user/profile_pic/' + deleteImg); // Added missing forward slash
                }
                const update = await userRepo.updateById({ profile_image: "" }, checkUser._id);
                if (update) {
                    utils.saveUserActivity({
                        userId: update._id,
                        title: 'Profile Updated!',
                        description: (req.user.full_name ? req.user.full_name : req.user.first_name + ' ' + req.user.last_name) + ' has Remove User Profile Picture.',
                    });
                    return res.status(200).send({
                        data: "success"
                    });
                } else {
                    return res.status(500).send({ // Changed status code to 500 for server error
                        message: "Something went wrong"
                    });
                }
            } else {
                return res.status(404).send({ // Changed status code to 404 for user not found
                    message: "User not found"
                });
            }
        } catch (error) {
            console.log(error.message);
            return res.status(500).send({ // Changed status code to 500 for server error
                message: error.message // Changed 'e' to 'error' for consistency
            });
        }
    }


    // Admin User Section

    /* @Method: list
       // @Description: To get all the User from DB
       */
    async adminUserList(req, res) {
        try {
            let status = '';
            if (req.query.status) {
                status = req.query.status;
            }
            let userRole = await roleRepo.getByField({ role: "sub_admin" });
            let getAllRole = await roleRepo.getAllByField({ role: { $ne: "admin" }, isDeleted: false });

            let totalAdminUsers = await userRepo.getUserCountByParam({ isDeleted: false, role: userRole._id, parent_id: null });
            let inactiveAdminUsers = await userRepo.getUserCountByParam({ isDeleted: false, status: 'Inactive', role: userRole._id, parent_id: null });
            let activeAdminUsers = await userRepo.getUserCountByParam({ isDeleted: false, status: 'Active', role: userRole._id, parent_id: null });
            let bannedAdminUsers = await userRepo.getUserCountByParam({ isDeleted: false, status: 'Banned', role: userRole._id, parent_id: null });;
            res.render('user/views/admin-user-list.ejs', {
                page_name: 'admin-user-management',
                page_title: 'Admin User Management',
                user: req.user,
                status,
                fetchRole: getAllRole,
                stats: {
                    totalAdminUsers,
                    inactiveAdminUsers,
                    activeAdminUsers,
                    bannedAdminUsers
                }
            });
        } catch (e) {
            return res.status(500).send({
                message: e.message
            });
        }
    };


    /* @Method: getAllUser
        // @Description: To get all the User from DB
        */
    async getAllAdminUser(req, res) {
        try {
            let start = parseInt(req.body.start);
            let length = parseInt(req.body.length);
            let currentPage = 1;
            if (start > 0) {
                currentPage = parseInt((start + length) / length);
            }
            req.body.page = currentPage;
            // req.body.role = 'sub_admin';
            let user = await userRepo.getAllAdminUsers(req);
            let data = {
                "recordsTotal": user.total,
                "recordsFiltered": user.total,
                "data": user.docs
            };
            return {
                status: 200,
                data: data,
                message: `Data fetched successfully.`
            };
        } catch (e) {
            return {
                status: 500,
                data: [],
                message: e.message
            };
        }
    }


    /*  @Method: insert
           @Description: save  adminUser
      */
    async saveAdminUser(req, res) {
        try {

            let roleDetails = await roleRepo.getByField({ role: req.body.role });
            if (!_.isEmpty(roleDetails)) {
                req.body.role = roleDetails._id;
            }

            const newUser = new User();
            let random_pass = Math.random().toString(36).substr(2, 9);
            const readable_pass = random_pass;
            req.body.password = newUser.generateHash(random_pass);
            req.body.email = req.body.email.trim().toLowerCase();

            var chk = { isDeleted: false, email: req.body.email};
            let checkEmail = await userRepo.getByField(chk);
            if (!_.isEmpty(checkEmail)) {
                req.flash('error', "Sorry, an admin user account already exist with this email!");
                res.redirect(namedRouter.urlFor('admin.admin_user.listing'));
            } else {
                if (req.files && req.files.length) {
                    for (let file of req.files) {
                        req.body[file.fieldname] = file.filename;
                    }
                }
                if (req.body.fullName) {
                    const fullNameParts = req.body.fullName.trim().split(' ');
                    req.body.first_name = fullNameParts[0];
                    req.body.last_name = fullNameParts.slice(1).join(' ');
                }
                let saveUser = await userRepo.save(req.body);
                if (_.isObject(saveUser) && saveUser._id) {
                    utils.saveUserActivity({
                        userId: saveUser._id,
                        title: 'Account Created!',
                        description: (req.user.full_name ? req.user.full_name : req.user.first_name + ' ' + req.user.last_name) + ' has created User account.',
                    });
                    let emailData = { name: saveUser.first_name+' '+saveUser.last_name, email: saveUser.email, password: readable_pass, role: roleDetails.roleDisplayName, login_url: process.env.PRODUCTION_SERVER_BASE_URL };

                    await mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, saveUser.email, `Registration Successful || ${project_name}`, 'admin-user-registration', emailData);
                    
                    req.flash('success', 'Account created successfully');
                    res.redirect(namedRouter.urlFor('admin.admin_user.listing'));
                } else {
                    req.flash('error', "Failed to create new account");
                    res.redirect(namedRouter.urlFor('admin.admin_user.listing'));
                }
            }
        } catch (e) {
            console.log(e.message);
            req.flash('error', e.message);
            res.redirect(namedRouter.urlFor('admin.admin_user.listing'));
        }
    };


    /**
      * @Method: detail
      * @Description: To get Admin  User account detail information
      */
    async adminUserDetail(req, res) {
        try {
            let details = await userRepo.getById(mongoose.Types.ObjectId(req.params.id));
            let contryList = await Utils.phoneNumberContryCode();

            if (!_.isEmpty(details)) {
                let activities = await userActivityTimelinesRepo.getAllByFieldWithSortAndLimit({ userId: details._id, isDeleted: false }, { createdAt: -1 }, 10);
                res.render('user/views/admin-user-account.ejs', {
                    page_name: 'admin-user-management',
                    page_title: 'Account',
                    user: req.user,
                    response: details,
                    contryList: contryList,
                    activities: activities ? activities : []
                });
            } else {
                req.flash('error', "Sorry User not found!");
                res.redirect(namedRouter.urlFor('admin.admin_user.listing'));
            }
        } catch (e) {
            throw e;
        }
    };

    /**
        * @Method: update admin user
        * @Description: update admin user information action
        */
    async updateAdminUser(req, res) {
        try {
            let memberDetails = await userRepo.getById(req.body.id)
            if (!req.body?.email?.trim()) {
                req.flash('error', 'Email Should Not Be Empty!');
                res.redirect(namedRouter.urlFor('members.listing', { id: memberDetails?.parent_id }));
            } else {
                req.body.email = req.body.email.trim().toLowerCase();
                let chkEmail = {
                    isDeleted: false,
                    email: { $regex: '^' + req.body.email + '$', $options: 'i' },
                    _id: { $ne: mongoose.Types.ObjectId(req.body.id) }
                };
                let checkEmail = await userRepo.getByField(chkEmail);
                if (!_.isEmpty(checkEmail)) {
                    req.flash('error', "Email already used for another account.");
                    res.redirect(namedRouter.urlFor('admin.admin_user.view', {
                        id: req.body.id
                    }));
                } else {
                    let checkPhone = await userRepo.getByField({ isDeleted: false, email: { $regex: '^' + req.body.phone + '$', $options: 'i' }, _id: { $ne: mongoose.Types.ObjectId(req.body.id) } });
                    if (checkPhone) {
                        req.flash('error', "Contact number already used for another account.");
                        res.redirect(namedRouter.urlFor('admin.admin_user.view', {
                            id: req.body.id
                        }));
                    } else {
                        let accountDetails = await userRepo.getById(req.body.id);
                        if (req.files && req.files.length) {
                            for (let file of req.files) {
                                if (accountDetails && accountDetails[file.fieldname] && fs.existsSync('./public/uploads/user/profile_pic/' + accountDetails[file.fieldname])) {
                                    fs.unlinkSync('./public/uploads/user/profile_pic/' + accountDetails[file.fieldname]);
                                }
                                req.body[file.fieldname] = file.filename;
                            }
                        }
                        req.body = utils.handleNameFields(req.body)
                        /** Only for geolocation */
                        if (req.body.location && req.body.location !== '') {
                            req.body.location = JSON.parse(req.body.location);
                        } else {
                            const { location, ...rest } = req.body;
                            req.body = rest;
                        }
                        let userUpdate = await userRepo.updateById(req.body, mongoose.Types.ObjectId(req.body.id));
                        console.log("userUpdate", userUpdate)
                        if (_.isObject(userUpdate) && userUpdate._id) {
                            utils.saveUserActivity({
                                userId: userUpdate._id,
                                title: 'Account Updated!',
                                description: (req.user.full_name ? req.user.full_name : req.user.first_name + ' ' + req.user.last_name) + ' has updated User account.',
                            });
                            req.flash('success', 'Admin User updated successfully.');
                            res.redirect(namedRouter.urlFor('admin.admin_user.view', {
                                id: req.body.id
                            }));

                        } else {
                            req.flash('error', 'Failed to update User account.');
                            res.redirect(namedRouter.urlFor('admin.admin_user.view', {
                                id: req.body.id
                            }));
                        }
                    }

                }
            }


        } catch (e) {
            console.log(e);
            req.flash('error', e.message);
            res.redirect(namedRouter.urlFor('admin.user.view', {
                id: req.body.id
            }));
        }
    };

    /* @Method: updateAdminProfile
    // @Description: Update admin Profile 
    */
    async updateAdminProfile(req, res) {
        try {
            const id = mongoose.Types.ObjectId(req.body.id);
            req.body.email = req.body.email.trim().toLowerCase();
            let userAvail = await userRepo.getByField({ email: { $regex: '^' + req.body.email.trim() + '$', $options: 'i' }, _id: { $ne: id }, isDeleted: false });
            console.log({ userAvail })
            if (userAvail) {
                req.flash('error', "Email address already taken for some other account.");
                res.redirect(namedRouter.urlFor('admin.profile', {
                    id: id
                }));
            } else {
                // let userData = await userRepo.getById(id);

                if (req.files && req.files.length) {
                    for (let file of req.files) {
                        // if (userdata.profile_image && file.fieldname == 'profile_image') {
                        //     if (fs.existsSync('./public/uploads/user/' + userdata.profile_image) && userdata.profile_image) {
                        //         fs.unlinkSync('./public/uploads/user/' + userdata.profile_image);
                        //     }
                        // }

                        req.body[file.fieldname] = file.filename;
                    }
                }
                console.log("Body", req.body)
                req.body.fullName = req.body.first_name.trim() + '' + req.body.last_name.trim
                let userUpdate = await userRepo.updateById(req.body, id);
                console.log({ userUpdate })
                if (!_.isEmpty(userUpdate) && userUpdate._id) {
                    req.flash('success', "Profile updated successfully.");
                    res.redirect(namedRouter.urlFor('user.dashboard'));
                } else {
                    req.flash('error', "Failed to update profile.");
                    res.redirect(namedRouter.urlFor('admin.profile', {
                        id: id
                    }));
                }
            }
        } catch (e) {
            console.log("error-->>", e);
            return res.status(500).send({
                message: e.message
            });
        }
    };

    /**
        * @Method: admin user Security
        * @Description: To get User security information
        */
    async adminuserSecurity(req, res) {
        try {
            let details = await userRepo.getByIdWithUserDevices(mongoose.Types.ObjectId(req.params.id));
            if (!_.isEmpty(details)) {
                res.render('user/views/admin-user-security.ejs', {
                    page_name: 'admin-user-management',
                    page_title: 'Security',
                    user: req.user,
                    response: details
                });
            } else {
                req.flash('error', "Sorry User not found!");
                res.redirect(namedRouter.urlFor('admin.admin_user.listing'));
            }
        } catch (e) {
            throw e;
        }
    };

    /* @Method: resetPassword
    // @Description: admin user Reset Password
    */
    async adminuserresetPassword(req, res) {
        try {
            let user = await userRepo.getById(req.params.id);
            if (user) {
                let random_pass = utils.customOtpGenerate(8);
                let readable_pass = random_pass;
                random_pass = new User().generateHash(random_pass);
                let userUpdate = await userRepo.updateById({
                    "password": random_pass
                }, user._id);
                if (!userUpdate) {
                    req.flash('error', 'Account Not Found.');
                    res.redirect(namedRouter.urlFor('admin.admin_user.listing'));
                } else {
                    utils.saveUserActivity({
                        userId: userUpdate._id,
                        title: 'Account Password Reset!',
                        description: (req.user.full_name ? req.user.full_name : req.user.first_name + ' ' + req.user.last_name) + ' has reset User account password.',
                    });
                    let emailData = { name: user.fullName, password: readable_pass };
                    await mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, user.email, `Reset Password || ${project_name}`, 'admin-user-change-password', emailData);
                    req.flash('success', 'User will receive a new password via email.');
                    res.redirect(namedRouter.urlFor('admin.admin_user.view', { id: user._id }));
                }
            } else {
                req.flash('error', 'Account not found.');
                res.redirect(namedRouter.urlFor('admin.admin_user.listing'));
            }
        } catch (e) {
            return res.status(500).send({
                message: e.message
            });
        }
    };
    /* @Method: delete admin user
     // @Description: admin user Delete
     */
    async deleteAdminUser(req, res) {
        try {
            let userDelete = await userRepo.updateById({
                "isDeleted": true
            }, req.params.id);
            if (!_.isEmpty(userDelete) && userDelete._id) {
                utils.deleteUserActivity({ userId: userDelete._id });
                req.flash('success', 'Account Deleted Successfully');
                if (userDelete.profile_image) {
                    if (fs.existsSync('./public/uploads/user/profile_pic/' + userDelete.profile_image)) {
                        fs.unlinkSync('./public/uploads/user/profile_pic/' + userDelete.profile_image);
                    }
                }
            } else {
                req.flash('error', 'Failed to delete account');
            }
            res.redirect(namedRouter.urlFor('admin.admin_user.listing'));
        } catch (e) {
            return res.status(500).send({
                message: e.message
            });
        }
    };

    /*
        @Method: statusChange
        @Description: Change The status Of User
    
    */
    async statusChangeAdminUser(req, res) {
        try {
            let userInfo = await userRepo.getById(req.params.id);
            if (!_.isEmpty(userInfo)) {
                let userStatus = req.query.status;
                let userUpdate = await userRepo.updateById({ status: userStatus }, req.params.id);
                if (!_.isEmpty(userUpdate) && userUpdate._id) {
                    utils.saveUserActivity({
                        userId: userUpdate._id,
                        title: 'Account Status Changed!',
                        description: (req.user.full_name ? req.user.full_name : req.user.first_name + ' ' + req.user.last_name) + ' has changed account status from <b>"' + userInfo.status + '"</b> to <b>"' + userStatus + '"</b>.',
                    });
                    req.flash("success", "Account Status Has Been Changed Successfully");
                } else {
                    req.flash('error', "Something went wrong!");
                }
                if (req.query.path) {
                    res.redirect(req.query.path);
                } else {
                    res.redirect(namedRouter.urlFor('admin.admin_user.listing'));
                }
            } else {
                req.flash("error", "Account status has not been changed successfully");
                res.redirect(namedRouter.urlFor("admin.admin_user.listing"));
            }
        } catch (err) {
            throw err;
        }
    };

    /*
        @Method: adminuserUpdatePassword
        @Description: User password change
    */
    async adminuserUpdatePassword(req, res) {
        try {
            let user = await userRepo.getById(req.body.id);
            if (user && user._id) {
                let new_password = new User().generateHash(req.body.newPassword);
                let userUpdate = await userRepo.updateById({
                    "password": new_password
                }, user._id);

                if (userUpdate && userUpdate._id) {
                    utils.saveUserActivity({
                        userId: userUpdate._id,
                        title: 'Account Password Changed!',
                        description: (req.user.full_name ? req.user.full_name : req.user.first_name + ' ' + req.user.last_name) + ' has changed account password.',
                    });
                    let emailData = { name: user.fullName, password: req.body.newPassword };
                    await mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, user.email, `Change Password || ${project_name}`, 'admin-user-change-password', emailData);
                    req.flash('success', "Account password has been changed successfully.");
                } else {
                    req.flash('error', "Failed to update password.");
                }
                res.redirect(namedRouter.urlFor('admin.admin_user.security', { id: user._id }));
            } else {
                req.flash('error', "Something went wrong! No account found.");
                res.redirect(namedRouter.urlFor('admin.admin_user.listing'));
            }
        } catch (e) {
            console.log(e);
            return res.status(500).send({
                message: e.message
            });
        }
    };














}

module.exports = new UserController();