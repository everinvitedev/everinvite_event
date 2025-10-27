
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const User = require('user/models/user.model');
const userRepo = require("../user/repositories/user.repository");
const roleRepo = require('role/repositories/role.repository');
const userDevicesRepo = require('user_devices/repositories/user_devices.repository');
const { validationResult } = require('express-validator');
const e = require('connect-flash');
const utils = require("../../helper/utils");
const slug = require('slug');
const crypto = require('crypto');
const algorithm = 'aes-256-cbc';
const cryptoSecretKey = process.env.CRYPTO_SECRET_KEY;
const key = crypto.scryptSync(cryptoSecretKey, 'salt', 32);
const iv = Buffer.alloc(16, 0);
const stripeHelper = require("../../helper/stripe");



class UserController {
    constructor() { }


    /* @Method: signup
    // @Description: user signup
    */
    async signup(req, res) {
        try {
            const userRole = await roleRepo.getByField({ role: "user" });
            req.body.role = userRole._id;
            if (!req.body?.first_name?.trim()) {
                requestHandler.throwError(400, 'Bad Request', 'First Name is required')();
            }
            if (!req.body?.last_name?.trim()) {
                requestHandler.throwError(400, 'Bad Request', 'Last Name is required')();
            }
            if (!req.body?.email?.trim()) {
                requestHandler.throwError(400, 'Bad Request', 'Email address is required')();
            }
            req.body.email = req.body.email.trim().toLowerCase();


            if (!req.body?.password?.trim()) {
                requestHandler.throwError(400, 'Bad Request', 'Password is required')();
            }

            req.body.fullName = req.body.first_name.trim() + ' ' + req.body.last_name.trim();
            let userExist = await userRepo.getByField({ email: req.body.email, role: userRole._id, isDeleted: false });

            // 
            if (userExist) {
                return requestHandler.throwError(400, 'Bad Request', 'User already exists with same email! Kindly proceed to the signin page.')();
            } else {
                // req.body.isEmailVerified = true
                req.body.password = new User().generateHash(req.body.password);
                let slug_data = slug(req.body.fullName, { lower: true, replacement: '_' });
                req.body.slug = slug_data;

                const customer = await stripeHelper.createCustomer({ 'email': req.body.email, 'phone': req.body.phone, 'fullName': req.body.fullName });

                req.body.stripeCustomerId = customer.id;

                let saveUser = await userRepo.save(req.body);
                if (!_.isEmpty(saveUser) && saveUser._id) {

                    let token = jwt.sign({
                        id: saveUser._id
                    }, config.auth.jwtSecret, {
                        expiresIn: config.auth.jwt_expiresin
                    });

                    utils.saveUserActivity({
                        userId: saveUser._id,
                        title: 'Account Created!',
                        description: (req.body.full_name ? req.body.full_name : req.body.email) + ' has completed signup process.',
                    });
                    return requestHandler.sendSuccess(res, "Registration successful.")({ saveUser, token });

                } else {
                    return requestHandler.throwError(400, 'Bad Request', 'Something went wrong!')();
                }
            }

        } catch (error) {
            await utils.storeError({ "user_id": null, "api_url": "/api/user/signup", "error_msg": error.message });
            return requestHandler.sendError(req, res, error);
        }
    };
    /*@Method:socialsignup
    //@Description: user social signup
    */
    async socialSignup(req, res) {
        try {
            if (!req.body?.social_id) {
                requestHandler.throwError(400, 'Bad Request', 'Social Id is required')();
            }
            if (!req.body?.register_type && !req.body.register_type.includes("Normal", "Google", "Apple")) {
                requestHandler.throwError(400, 'Bad Request', 'Register type is required. Please use this register type google apple')();
            }
            let roleData = await roleRepo.getByField({ role: "user" });
            let isUserExists = await userRepo.getUserByField({
                socialId: req.body.social_id,
                role: roleData._id,
                registerType: req.body.register_type,
                status: "Active",
                isDeleted: false
            });
            if (!_.isEmpty(isUserExists)) {
                let token = jwt.sign({
                    id: isUserExists._id
                }, config.auth.jwtSecret, {
                    expiresIn: config.auth.jwt_expiresin
                });


                if (_.has(req.body, 'deviceType') && !_.isEmpty(req.body.deviceType)) {
                    let userDeviceData = {
                        'deviceType': req.body.deviceType,
                        'deviceToken': req.body.deviceToken,
                        'isSignup': true
                    };
                    isUserExists = await userDevicesRepo.updateById(isUserExists._id, userDeviceData);
                }
                if (isUserExists) {
                    let uData = await userRepo.getUserDetails({ '_id': isUserExists._id });

                    return requestHandler.sendSuccess(res, "You have successfully logged in.")(uData[0], { token });
                } else {
                    return requestHandler.throwError(400, 'Bad Request', 'Something went wrong!')();
                }
            } else {
                const userExist = await userRepo.getByField({ 'email': req.body.email, 'isDeleted': false });

                if (!_.isEmpty(userExist) && !_.isNull(userExist)) {
                    return requestHandler.sendError(req, res, { status: 403, message: 'A user already exists with same email! Kindly use another one.' })
                } else {
                    const roleDetails = await roleRepo.getByField({ role: "user" });
                    req.body.role = roleDetails._id;
                    req.body.socialId = req.body.social_id;
                    req.body.registerType = req.body.register_type;

                    if (req.body.email !== "" && req.body.email !== null && req.body.fullName !== "" && req.body.fullName !== null) {
                        const customer = await stripeHelper.createCustomer({ 'email': req.body.email, 'phone': req.body.phone, 'fullName': req.body.fullName });

                        req.body.stripeCustomerId = customer.id;
                    } 

                    let userData = await userRepo.save(req.body);

                    let token = jwt.sign({
                        id: userData._id
                    }, config.auth.jwtSecret, {
                        expiresIn: config.auth.jwt_expiresin
                    });

                    let uData = await userRepo.getUserDetails({ '_id': userData._id });

                    return requestHandler.sendSuccess(res, "You have successfully registered and logged into EverInvite")(uData[0], { token });
                }
            }
        } catch (error) {
            console.log("error------------------------", error)
            await utils.storeError({ "user_id": null, "api_url": "/api/user/socialsignup", "error_msg": error.message });
            return requestHandler.sendError(req, res, error);
        }

    }


    /* @Method: signin
    // @Description: user signin
    */
    async signin(req, res) {
        try {
            if (!req.body?.email?.trim()) {
                // requestHandler.throwError(400, 'Bad Request', 'Email address is required')();
                return requestHandler.sendError(req, res, { status: 400, message: "Email address is required" });
            }
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                requestHandler.sendError(req, res, { status: 400, data: {}, message: errors.errors[0].msg });
            } else {
                req.body.email = req.body.email.trim().toLowerCase();

                const userRole = await roleRepo.getByField({ role: "user" });

                const userExist = await userRepo.getByField({ email: req.body.email, role: userRole._id, isDeleted: false, userType: req.body.userType });

                if (userExist && userExist.status == 'Active') {
                    if (!req.body.password?.trim()) {
                        // requestHandler.throwError(400, 'Forbidden', 'Password is required!')(res);
                        return requestHandler.sendError(req, res, { status: 400, message: "Password is required!" });
                    } else {
                        if (!(new User().validPassword(req.body.password, userExist.password))) {
                            // requestHandler.throwError(400, 'Forbidden', 'Authentication failed!')();
                            return requestHandler.sendError(req, res, { status: 400, message: "Authentication failed!" });
                        } else {
                            utils.saveUserActivity({
                                userId: userExist._id,
                                title: 'Logged In!',
                                description: (userExist.fullName ? userExist.fullName : userExist.email) + ' has logged in.',
                            });

                            await userRepo.updateById({ isOnline: true }, userExist._id);

                            if (!_.isEmpty(req.body.deviceToken) && !_.isNull(req.body.deviceToken) && !_.isEmpty(req.body.deviceType) && !_.isNull(req.body.deviceType)) {
                                await userRepo.updateById({
                                    deviceType: req.body.deviceType.toLowerCase(),
                                    deviceToken: req.body.deviceToken
                                }, userData._id);
                            }

                            let userDetails = await userRepo.getUserDetails({ _id: userExist._id });
                            let token = jwt.sign({
                                id: userExist._id
                            }, config.auth.jwtSecret, {
                                expiresIn: config.auth.jwt_expiresin
                            });
                            requestHandler.sendSuccess(res, "Logged in successfully.")(userDetails[0], { token });
                        }
                    }
                } else if (userExist && userExist.status == 'Inactive') {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops! Your account was set as Inactive. Kindly contact support to access your account." });
                    // requestHandler.throwError(400, 'Bad Request', 'Oops! Your account was set as Inactive. Kindly contact support to access your account.')();
                } else if (userExist && userExist.status == 'Banned') {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops! Your account was set as banned. Kindly contact support to access your account." });
                    // requestHandler.throwError(400, 'Bad Request', 'Oops! Your account was set as banned. Kindly contact support to access your account.')();
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops! No user found. Kindly proceed to the signup page." });
                    // requestHandler.throwError(400, 'Bad Request', 'Oops! No user found. Kindly proceed to the signup page.')();
                }
            }
        } catch (error) {
            console.log("error------------>", error)
            await utils.storeError({ "user_id": null, "api_url": "/api/user/signin", "error_msg": error.message });
            return requestHandler.sendError(req, res, error);
        }
    };

    /* @Method: profile
    // @Description: user profile
    */
    async profile(req, res) {
        try {

            let userDetails = await userRepo.getUserDetails({ "_id": mongoose.Types.ObjectId(req.user._id) });
            if (!_.isEmpty(userDetails)) {
                requestHandler.sendSuccess(res, "Profile details fetched successfully.")(userDetails[0]);
            } else {
                requestHandler.throwError(400, 'Bad Request', 'Oops! No user found')();
            }
        } catch (error) {
            await utils.storeError({ "user_id": logged_in_user, "api_url": "/api/user/profile", "error_msg": error.message });
            return requestHandler.sendError(req, res, error);
        }
    };

    /* @Method: logout
    // @Description: user logout
    */
    async logout(req, res) {
        try {
            var logged_in_user = req.user._id;

            const token = req.headers['token'];
            let findDevice = await userDevicesRepo.getByField({ access_token: token, isDeleted: false, userId: logged_in_user });
            if (findDevice) {
                await userDevicesRepo.delete(findDevice._id);
            }

            await userRepo.updateById({ 'deviceToken': '', 'last_seen': new Date(), 'isOnline': false }, logged_in_user);

            utils.saveUserActivity({
                userId: logged_in_user,
                title: 'Logged Out!',
                description: (req.user.fullName ? req.user.fullName : req.user.email) + ' has logged out.',
            });
            requestHandler.sendSuccess(res, 'Logged out successfully')(null);
        } catch (error) {
            await utils.storeError({ "user_id": logged_in_user, "api_url": "/api/user/logout", "error_msg": error.message });
            return requestHandler.sendError(req, res, error);
        }
    };

    async delete(req, res) {
        try {
            var logged_in_user = req.user._id;

            let userDelete = await userRepo.updateById({
                "isDeleted": true
            }, logged_in_user);
            if (!_.isEmpty(userDelete) && userDelete._id) {
                utils.deleteUserActivity({ userId: userDelete._id });
                userDevicesRepo.bulkDelete({ userId: userDelete._id });
                if (userDelete.profile_image) {
                    if (fs.existsSync('./public/uploads/user/profile_pic/' + userDelete.profile_image)) {
                        fs.unlinkSync('./public/uploads/user/profile_pic/' + userDelete.profile_image);
                    }
                }
                if (userDelete.service_images.length) {
                    for (let i = 0; i < userDelete.service_images.length; i++) {
                        if (fs.existsSync('./public/uploads/user/profile_pic/' + userDelete.service_images[i])) {
                            fs.unlinkSync('./public/uploads/user/profile_pic/' + userDelete.service_images[i]);
                        }
                    }
                }
                //delete favourite inspiration
                let getFavouriteInspirations = await favouriteInspirationRepo.getAllByField({
                    isDeleted: false,
                    userId: userDelete._id
                });
                if (getFavouriteInspirations.length) {
                    for (let i = 0; i < getFavouriteInspirations.length; i++) {
                        await favouriteInspirationRepo.hardDelete(getFavouriteInspirations[i]._id)
                    }
                }
                //delete event
                let getUserEvents = await eventRepo.getAllByField({
                    isDeleted: false,
                    user_id: userDelete._id
                });
                if (getUserEvents.length) {
                    for (let i = 0; i < getUserEvents.length; i++) {
                        await eventRepo.hardDelete(getUserEvents[i]._id)
                    }
                }
                //delete hired vendors
                let getEventVendors = await eventVendorRepo.getAllByField({
                    isDeleted: false,
                    user_id: userDelete._id
                });
                if (getEventVendors.length) {
                    for (let i = 0; i < getEventVendors.length; i++) {
                        await eventVendorRepo.hardDelete(getEventVendors[i]._id)
                    }
                }
                //delete event seat
                let getEventSeats = await eventSeatRepo.getAllByField({
                    isDeleted: false,
                    user_id: userDelete._id
                });
                if (getEventSeats.length) {
                    for (let i = 0; i < getEventSeats.length; i++) {
                        await eventSeatRepo.delete(getEventSeats[i]._id)
                    }
                }
                //delete event guest
                let getEventGuest = await eventGuestRepo.getAllByField({
                    isDeleted: false,
                    user_id: userDelete._id
                });
                if (getEventGuest.length) {
                    for (let i = 0; i < getEventGuest.length; i++) {
                        await eventGuestRepo.delete(getEventGuest[i]._id)
                    }
                }
                //delete event calender
                let getEventCalender = await eventCalendarRepo.getAllByField({
                    isDeleted: false,
                    user_id: userDelete._id
                });
                if (getEventCalender.length) {
                    for (let i = 0; i < getEventCalender.length; i++) {
                        await eventCalendarRepo.delete(getEventCalender[i]._id)
                    }
                }
                //delete ad clicks
                let getAdClicks = await adClickRepo.getAllByField({
                    isDeleted: false,
                    customer_id: userDelete._id
                });
                if (getAdClicks.length) {
                    for (let i = 0; i < getAdClicks.length; i++) {
                        await adClickRepo.delete(getAdClicks[i]._id)
                    }
                }
                //delete klaviyo account
                if (userDelete.klaviyo_id !== "") {
                    await klaviyoHelper.deleteAccount(userDelete.klaviyo_id);
                    userRepo.updateById({ klaviyo_id: "" }, userDelete._id)
                }

                //delete reviews
                let getVendorReviews = await vendorReviewRepo.getAllByField({
                    isDeleted: false,
                    user_id: userDelete._id
                });
                if (getVendorReviews.length) {
                    for (let i = 0; i < getVendorReviews.length; i++) {
                        await vendorReviewRepo.delete(getVendorReviews[i]._id)
                    }
                };
                //Cancel subscription if user is vendor
                if (userDelete.userType == "Vendor") {
                    let getSubscriptionData = await stripeSubscriptionRepo.getByField({
                        "vendor_id": userDelete._id,
                        "subscription_status": "Ongoing"
                    });
                    if (!_.isNull(getSubscriptionData) && getSubscriptionData.stripe_subscription_id !== "") {
                        await stripeHelper.cancelSubscription(getSubscriptionData.stripe_subscription_id);

                    }
                }

                let email_message = "Your profile has been removed."
                let user_name = (userDelete.full_name != '') ? userDelete.full_name : userDelete.email;

                let emailData = {
                    name: user_name,
                    message: email_message,
                    project_name: `${project_name}`
                };

                let isMailSend = await mailHelper.sendMail(
                    `${project_name} <${process.env.FROM_EMAIL}>`,
                    userDelete.email,
                    `Profile Remove || ${project_name}`,
                    "user-notification",
                    emailData
                );


                requestHandler.sendSuccess(res, 'Your account deleted permanently!')(null);
            } else {
                requestHandler.throwError(400, 'Bad Request', 'Failed to delete your account')();
            }
        } catch (error) {
            await utils.storeError({ "user_id": logged_in_user, "api_url": "/api/user/delete", "error_msg": error.message });
            return requestHandler.sendError(req, res, error);
        }
    };


    /* @Method: forgotPassword
    // @Description: User forgot password
    */
    async forgotPassword(req, res) {
        try {
            if (!_.has(req.body, "email") || (_.has(req.body, "email") && (_.isUndefined(req.body.email) || _.isNull(req.body.email) || _.isEmpty(req.body.email)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Email address is required!" });
            };

            let user = await userRepo.getByField({ "email": req.body.email.trim().toLowerCase(), "isDeleted": false });

            if (!_.isEmpty(user) && !_.isNull(user)) {

                if (user.status == "Inactive") {
                    return requestHandler.sendError(req, res, { status: 404, message: "Your account was made Inactive by the Administrator!" });
                };
                if (user.status == "Banned") {
                    return requestHandler.sendError(req, res, { status: 404, message: "Your account was Banned by the Administrator!" });
                };

                const resetPasswordOTP = Math.floor(1000 + Math.random() * 9000);
                let otp_expire_time = moment().add(3, "minutes").format();

                req.body.reset_password_otp = resetPasswordOTP;
                req.body.reset_password_otp_expire_on = otp_expire_time;

                await userRepo.updateById(req.body, user._id);

                const emailData = {
                    name: user.full_name,
                    email: user.email,
                    reset_pass_otp: resetPasswordOTP
                };

                let sendMail = await mailHelper.sendMail(`${project_name} <${process.env.FROM_EMAIL}>`, user.email.trim(), `Forgot Password OTP || ${project_name}`, 'forgot-password', emailData);

                if (sendMail) {
                    return requestHandler.sendSuccess(res, "An OTP has been sent to your email address.")();
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Unable to send OTP at this moment. Please try again later!" });
                }
            } else {
                return requestHandler.sendError(req, res, { status: 403, message: "Unable to find your account! Please enter your registered email address!" });
            }
        } catch (e) {
            return requestHandler.sendError(req, res, { status: 500, message: e.message });
        }
    };




    /* @Method: verifyForgotPasswordOTP
    // @Description: User verify Forgot Password OTP
    */
    async verifyForgotPasswordOTP(req, res) {
        try {
            if (!_.has(req.body, "email") || (_.has(req.body, "email") && (_.isUndefined(req.body.email) || _.isNull(req.body.email) || _.isEmpty(req.body.email)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Email address is required!" });
            };

            if (!_.has(req.body, "code") || (_.has(req.body, "code") && (_.isUndefined(req.body.code) || _.isNull(req.body.code) || _.isEmpty(req.body.code)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Code is required!" });
            };

            let user = await userRepo.getByField({ "email": req.body.email.trim().toLowerCase(), "reset_password_otp": req.body.code.trim(), "isDeleted": false });

            if (!_.isEmpty(user) && !_.isNull(user)) {
                if (moment(moment().format()).isSameOrBefore(user.reset_password_otp_expire_on)) {

                    await userRepo.updateById({ "reset_password_otp": "", "reset_password_otp_expire_on": null, }, user._id);

                    return requestHandler.sendSuccess(res, "OTP has been verified successfully.")();
                } else {
                    await userRepo.updateById({ "reset_password_otp": "", "reset_password_otp_expire_on": null, }, user._id);

                    return requestHandler.sendSuccess(res, "Reset password OTP has expired. Please try again!")();
                }
            } else {
                return requestHandler.sendError(req, res, { status: 403, message: "Please enter correct credentials!" });
            }
        } catch (error) {
            return requestHandler.sendError(req, res, error);
        }
    };




    /* @Method: resetPassword
    // @Description: User reset password
    */
    async resetPassword(req, res) {
        try {
            if (!_.has(req.body, "email") || (_.has(req.body, "email") && (_.isUndefined(req.body.email) || _.isNull(req.body.email) || _.isEmpty(req.body.email)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "Email address is required!" });
            };

            if (!_.has(req.body, "new_password") || (_.has(req.body, "new_password") && (_.isUndefined(req.body.new_password) || _.isNull(req.body.new_password) || _.isEmpty(req.body.new_password)))) {
                return requestHandler.sendError(req, res, { status: 400, message: "New password is required!" });
            };

            let user = await userRepo.getByField({ "email": req.body.email.trim().toLowerCase(), "isDeleted": false });
            if (!_.isEmpty(user)) {
                if (user.status == "Inactive") {
                    return requestHandler.sendError(req, res, { status: 400, message: "Account was made Inactive by the administrator!" });
                };

                if (user.status == "Banned") {
                    return requestHandler.sendError(req, res, { status: 400, message: "Account was Banned by the administrator!" });
                };

                if (!new User().validPassword(req.body.new_password, user.password)) {
                    let updateUser = await userRepo.updateById({ "password": new User().generateHash(req.body.new_password) }, user._id)

                    if (updateUser && updateUser._id) {
                        return requestHandler.sendSuccess(res, "Password has been reset successfully !")(updateUser);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Something went wrong! Unable to reset password at this moment" });
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Old password and new password cannot be the same!" });
                }
            } else {
                return requestHandler.sendError(req, res, { status: 403, message: "Please enter your registered phone number!" });
            }
        } catch (e) {
            return requestHandler.sendError(req, res, { status: 500, message: e.message });
        }
    };





    /**
     * @Method forgetPasswordChangePassword
     * @Description Change Password for Forget Password Request
    */
    async forgetPasswordChangePassword(req, res) {
        try {
            var logged_in_user = req.user._id;

            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                requestHandler.sendError(req, res, { status: 400, data: {}, message: errors.errors[0].msg });
            } else {
                let userData = await userRepo.getByField({ _id: logged_in_user, isDeleted: false, status: 'Active' });
                if (!_.isEmpty(userData) && userData.isDeleted == false) {
                    if (!userData.isOtpVerified) {
                        return requestHandler.throwError(400, 'Bad Request', 'Invalid Request!, Please restart your forgot password process.')();
                    } else {
                        const newUser = new User();
                        let newPassword = newUser.generateHash(req.body.new_password);
                        let updatedUser = await userRepo.updateById({ password: newPassword, isOtpVerified: false }, userData._id);
                        if (updatedUser && updatedUser._id) {
                            let emailData = {
                                user_full_name: updatedUser.full_name,
                                text: "Your password is reset successfully"
                            };
                            let isMailSend = await mailHelper.sendMail(
                                `${project_name} <${process.env.FROM_EMAIL}>`,
                                updatedUser.email,
                                `Password Reset || ${project_name}`,
                                "user-password-change",
                                emailData
                            );
                            if (isMailSend) {
                                utils.saveUserActivity({
                                    userId: logged_in_user,
                                    title: 'Password Reset Successfully',
                                    description: (req.user.full_name ? req.user.full_name : req.user.email) + ' has logged out.',
                                });

                                let userData = await userRepo.getUserDetails({ _id: updatedUser._id, });
                                requestHandler.sendSuccess(res, "Password Reset successfully. Please re-login to continue.")(userData[0]);
                            } else {
                                requestHandler.throwError(400, 'Bad Request', 'Something went wrong, email fail to send!')();
                            }
                        } else {
                            requestHandler.throwError(400, "Bad Request", "Something went wrong!")();
                        }
                    }

                } else {
                    requestHandler.throwError(400, "Bad Request", "Oops, no user found with this email address. Kindly proceed to signup!")();
                }
            }
        } catch (error) {
            await utils.storeError({ "user_id": logged_in_user, "api_url": "/api/user/forget-password/change", "error_msg": error.message });
            return requestHandler.sendError(req, res, error);
        }
    }

    /**
    * 
    * @Method : changePassword
    * @description : User change password
    */
    async changePassword(req, res) {
        try {
            var logged_in_user = req.user._id;

            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                requestHandler.sendError(req, res, { status: 400, data: {}, message: errors.errors[0].msg });
            } else {
                let userData = await userRepo.getByField({ _id: logged_in_user, isDeleted: false, status: 'Active' });
                if (!_.isEmpty(userData)) {
                    if (userData.validPassword(req.body.old_password, userData.password)) {
                        const newUser = new User();
                        let newPassword = newUser.generateHash(req.body.new_password);
                        if (req.body.old_password === req.body.new_password) {
                            return requestHandler.throwError(400, "Bad Request", "New password cannot be the same as the old password!")();
                        }
                        let updatedUser = await userRepo.updateById({ password: newPassword }, userData._id);
                        console.log({ updatedUser })
                        if (updatedUser && updatedUser._id) {
                            let emailData = {
                                user_full_name: updatedUser.fullName,
                                pasword: req.body.new_password,
                                text: "Your password is changed successfully"
                            };
                            let isMailSend = await mailHelper.sendMail(
                                `${project_name} <${process.env.FROM_EMAIL}>`,
                                updatedUser.email,
                                `Password Change || ${project_name}`,
                                "user-password-change",
                                emailData
                            );
                            if (isMailSend) {
                                utils.saveUserActivity({
                                    userId: logged_in_user,
                                    title: 'Password has been changed successfully',
                                    description: (req.user.fullName ? req.user.fullName : req.user.email) + ' has logged out.',
                                });

                                let userData = await userRepo.getUserDetails({ _id: updatedUser._id, });
                                requestHandler.sendSuccess(res, "Password has been changed successfully.")(userData[0]);
                            } else {
                                requestHandler.throwError(400, 'Bad Request', 'Something went wrong, email fail to send!')();
                            }
                        } else {
                            requestHandler.throwError(400, "Bad Request", "Something went wrong!")();
                        }
                    } else {
                        requestHandler.throwError(400, "Forbidden", "You have entered wrong old password!")();
                    }
                }
                else {
                    requestHandler.throwError(400, "Bad Request", "Oops, no user found with this email address. Kindly proceed to signup!")();
                }
            }
        } catch (error) {
            await utils.storeError({ "user_id": logged_in_user, "api_url": "/api/user/change-password", "error_msg": error.message });
            return requestHandler.sendError(req, res, error);
        }
    }

    /**
    * @method : updateProfile
    * @description : User update profile details
    */
    async profileUpdate(req, res) {
        try {
            var logged_in_user = req.user._id;
            let userDetails = await userRepo.getById(logged_in_user);
            req.body = utils.handleNameFields(req.body);
            if (req?.body?.phone) {
                req.body.phone = req.body.phone.replace(/[^0-9]/g, '');
            }
            if (_.has(req, "files")) {
                if (req.files.length > 0) {
                    for (var i = 0; i < req.files.length; i++) {
                        if (req.files[i].fieldname == "profile_image") {
                            req.body.profile_image = req.files[i].filename;
                            if (userDetails.profile_image != null && userDetails.profile_image != '') {
                                fs.unlink('./public/uploads/user/profile_pic/' + userDetails.profile_image, function (err) {
                                    if (err) req.flash('error', err.message);
                                });
                            }
                        };
                    }
                }
            }
            // req.body.isSignupCompleted = true;
            let slug_data = slug(req.body.fullName, { lower: true, replacement: '_' });
            req.body.slug = slug_data;
            const updateUserDetails = await userRepo.updateById(req.body, logged_in_user);
            if (updateUserDetails && updateUserDetails._id) {
                /* Save User Activity */
                utils.saveUserActivity({
                    userId: updateUserDetails._id,
                    title: 'User update profile details!',
                    description: (req.body.fullName ? req.body.fullName : req.body.email) + ' has update profile details.',
                });
                let userDetails = await userRepo.getUserDetails({ _id: updateUserDetails._id });
                if (userDetails) {
                    requestHandler.sendSuccess(res, "Profile details updated successfully.")(userDetails[0]);
                } else {
                    requestHandler.throwError(res, "Profile details retrieval failed.Please try again later.")({});
                }
            } else {
                requestHandler.throwError(400, 'Bad Request', 'Something went wrong!')();
            }
        } catch (error) {
            // 
            await utils.storeError({ "user_id": logged_in_user, "api_url": "/api/user/update-profile", "error_msg": error.message });
            return requestHandler.sendError(req, res, error);
        }
    };

    /**
   * @method : completeProfile
   * @description : User update profile details
   */
    async completeProfile(req, res) {
        try {
            var logged_in_user = req.user._id;

            let userDetails = await userRepo.getById(logged_in_user);
            let filesArray = [];
            let profile_image = "";
            let business_image = ""
            if (req.files && req.files.length) {
                for (let file of req.files) {
                    if (file.fieldname == "service_images") {
                        filesArray.push(file.filename);

                        req.body.service_images = filesArray
                    }
                    if (file.fieldname == "business_image") {
                        business_image = file.filename;
                        req.body.business_image = business_image
                    }
                    if (file.fieldname == "profile_image") {
                        profile_image = file.filename;
                        req.body.profile_image = profile_image
                    }
                    // req.body[file.fieldname] = file.filename;
                }
            }



            req.body.isSignupCompleted = true;

            const updateUserDetails = await userRepo.updateById(req.body, logged_in_user);
            if (updateUserDetails && updateUserDetails._id) {
                /* Save User Activity */
                utils.saveUserActivity({
                    userId: updateUserDetails._id,
                    title: 'User update profile details!',
                    description: (req.body.full_name ? req.body.full_name : req.body.email) + ' has update profile details.',
                });
                // let userDetails = await userRepo.getUserDetails({ _id: updateUserDetails._id });
                let userDetails = await userRepo.getVendorProfile(req)
                if (userDetails) {

                    requestHandler.sendSuccess(res, "Profile details updated successfully.")(userDetails[0]);
                } else {
                    requestHandler.throwError(res, "Profile details retrieval failed.Please try again later.")({});
                }
            } else {
                requestHandler.throwError(400, 'Bad Request', 'Something went wrong!')();
            }
        } catch (error) {
            // 
            await utils.storeError({ "user_id": logged_in_user, "api_url": "/api/user/update-profile", "error_msg": error.message });
            return requestHandler.sendError(req, res, error);
        }
    };

    /**
    * @method : emailVerify
    * @description : User email verified
    */
    async emailVerify(req, res) {
        try {
            // 
            if (!req.body?.id?.trim()) {
                return requestHandler.throwError(400, 'Bad Request', 'ID is required')();
            }
            const decipher = crypto.createDecipheriv(algorithm, key, iv);
            let decrypted = decipher.update(req.body.id.toString().trim(), 'hex', 'utf8');
            decrypted += decipher.final('utf8');
            //  // outputs the decrypted data
            // return true;
            let userData = await userRepo.getById(mongoose.Types.ObjectId(decrypted));
            if (_.isEmpty(userData)) {
                return requestHandler.throwError(400, 'Bad Request', 'Oops, no user found. Kindly proceed to signup')();
            }

            let updateObj = {
                otp: "",
                otpExpireTime: null,
                isEmailVerified: true,

            }
            if (userData.isEmailVerified) {
                // return  requestHandler.sendSuccess(res, "Account already verified")(userData);
                requestHandler.throwError(400, "Bad Request", "Account already verified")();

            } else {

                let userUpdate = await userRepo.updateById(updateObj, userData._id);
                if (!_.isEmpty(userUpdate) && userUpdate._id) {
                    let userData = await userRepo.getUserDetails({ _id: userUpdate._id });

                    let token = jwt.sign({ id: userData[0]._id }, config.auth.jwtSecret, { expiresIn: '12h' });
                    requestHandler.sendSuccess(res, "Email Verified Successfully! Welcome Onboard.")(userData[0], { token });
                } else {
                    requestHandler.throwError(400, "Bad Request", "Something went wrong!")();
                }
            }


        } catch (error) {
            await utils.storeError({ "user_id": null, "api_url": "/api/user/email-verify", "error_msg": error.message });
            return requestHandler.sendError(req, res, error);
        }
    }

    /**
     * @method : resendOtp
     * @description : Email verification process resent otp
     */
    async resendOtp(req, res) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                requestHandler.sendError(req, res, { status: 400, data: {}, message: errors.errors[0].msg });
            } else {
                const userRole = await roleRepo.getByField({ role: "user" });
                const userExist = await userRepo.getByField({ email: req.body.email, role: userRole._id, isDeleted: false });
                if (!_.isEmpty(userExist) && userExist._id) {
                    if (userExist.isEmailVerified) {
                        requestHandler.throwError(400, 'Bad Request', 'Your account has already been verified! Please proceed to the sign-in page.')();
                    } else {
                        let otp = await utils.customNumberOtp(4)
                        let updateObj = {
                            otp: otp,
                            otpExpireTime: moment().add(3, "minutes").format(),
                            isOtpVerified: false,
                        }
                        let updateUserDetails = await userRepo.updateById(updateObj, userExist._id);
                        if (!_.isEmpty(updateUserDetails) && updateUserDetails._id) {
                            let emailData = {
                                name: userExist.first_name,
                                email: userExist.email,
                                otp: otp,
                                project_name: `${project_name}`
                            };
                            let isMailSend = await mailHelper.sendMail(
                                `${project_name} <${process.env.FROM_EMAIL}>`,
                                userExist.email,
                                `Email Verification Resent OTP|| ${project_name}`,
                                "admin-user-registration-verification",
                                emailData
                            );
                            if (isMailSend) {
                                requestHandler.sendSuccess(res, "Verification code has been resent to your email. This OTP will expire in 3 minutes")({}, { otpExpireIn: req.body.otpExpireTime });
                            } else {
                                requestHandler.throwError(400, 'Bad Request', 'Something went wrong, email fail to send!')();
                            }
                        } else {
                            requestHandler.throwError(400, 'Bad Request', 'Something went wrong!')();
                        }
                    }
                } else {
                    requestHandler.throwError(400, "Bad Request", "Oops, no user found with this email. Kindly proceed to signup")();
                }
            }
        } catch (error) {
            await utils.storeError({ "user_id": null, "api_url": "/api/user/singup/resend-otp", "error_msg": error.message });
            return requestHandler.sendError(req, res, error);
        }
    }



};

module.exports = new UserController();
