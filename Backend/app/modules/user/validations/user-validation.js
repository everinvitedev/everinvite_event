const { check } = require('express-validator');

class UserValidationHandler {
    constructor() {
        this.check = check;
        this.mongoose = require('mongoose');
    }

    /* User Signup Api Validation */
    userSignupValidationRules() {
        return [
            this.check('email').trim().not().isEmpty().withMessage('Please provide a email address.').isEmail().withMessage('Please provide a valid email address.'),
            this.check('password').not().isEmpty().withMessage('Please provide a password.').trim().isLength({ min: 6 }).withMessage('Password must be at least 6 characters long.'),
            this.check('first_name').trim().not().isEmpty().withMessage('Please provide your first name.'),
            this.check('last_name').trim().not().isEmpty().withMessage('Please provide your last name.'),
            // this.check('fullName').trim().not().isEmpty().withMessage('Please provide your first name.'),
            this.check('business_name').trim().not().isEmpty().withMessage('Please provide your business name.'),
            this.check('business_location').trim().not().isEmpty().withMessage('Please provide your business location.'),
            this.check('latitude').trim().not().isEmpty().withMessage('Please provide your location latitude.'),
            this.check('longitude').trim().not().isEmpty().withMessage('Please provide your location longitude.'),
            this.check('phone').trim().not().isEmpty().withMessage('Please provide your phone number.').isMobilePhone().withMessage('Please Provide a valid phone Number'),
        ];
    }

    /* User update profile Api Validation */
    userProfileUpdateValidationRules() {
        return [
            this.check('email').trim().not().isEmpty().withMessage('Please provide a email address.').isEmail().withMessage('Please provide a valid email address.'),
            this.check('first_name').trim().not().isEmpty().withMessage('Please provide your first name.'),
            this.check('last_name').trim().not().isEmpty().withMessage('Please provide your last name.'),
            this.check('business_name').trim().not().isEmpty().withMessage('Please provide your business name.'),
            this.check('business_location').trim().not().isEmpty().withMessage('Please provide your business location.'),
            this.check('latitude').trim().not().isEmpty().withMessage('Please provide your location latitude.'),
            this.check('longitude').trim().not().isEmpty().withMessage('Please provide your location longitude.'),
            this.check('phone').trim().not().isEmpty().withMessage('Please provide your phone number.').isMobilePhone().withMessage('Please Provide a valid phone Number'),
        ];
    }

    memberProfileUpdateValidationRules() {
        return [
            this.check('email').trim().not().isEmpty().withMessage('Please provide a email address.').isEmail().withMessage('Please provide a valid email address.'),
            this.check('first_name').trim().not().isEmpty().withMessage('Please provide your first name.'),
            this.check('last_name').trim().not().isEmpty().withMessage('Please provide your last name.'),
            this.check('phone').trim().not().isEmpty().withMessage('Please provide your phone number.').isMobilePhone().withMessage('Please Provide a valid phone Number'),
        ];
    }
    /* User login Api Validation */
    loginValidationRule() {
        return [
            this.check('email').trim().not().isEmpty().withMessage('Please provide a email address or Phone number.').trim().withMessage('Please provide a valid email address or Phone number.'),
            this.check('password').not().isEmpty().withMessage('Please provide a password.').trim().isLength({ min: 6 }).withMessage('Password must be at least 6 characters long.'),
        ];
    }

    /* User forget password Api Validation */
    forgetPasswordValidationRule() {
        return [
            this.check('email').trim().not().isEmpty().withMessage('Please provide a email address or Phone number.').trim().withMessage('Please provide a valid email address or Phone number.'),
        ];
    }
    /* User forget password otp verified Api Validation */
    OtpValidationRule() {
        return [
            this.check('otp').not().isEmpty().withMessage('Please provide 4 digit Otp').trim().withMessage('Please provide 4 digit Otp.'),
            this.check('email').trim().not().isEmpty().withMessage('Please provide a email address or Phone number.').trim().withMessage('Please provide a valid email address or Phone number.'),
        ];
    }

    /* User forget password change password Api Validation */
    forgetPasswordChangePasswordValidationRule() {
        return [
            this.check('new_password').not().isEmpty().withMessage('Please enter new password').trim().withMessage('Please enter new password.'),
            this.check('confirm_password').not().isEmpty().withMessage('Please provide confirm password.').trim().withMessage('Please provide valid confirm password')
                .custom((value, { req }) => {
                    if (value !== req.body.new_password) {
                        throw new Error('New Password and Confirm Password do not match.');
                    }
                    return true;
                })
                .withMessage('New Password and Confirm Password do not match.'),
        ];
    }

    /* User change password Api Validation */
    changePasswordValidationRule() {
        return [
            this.check('old_password').not().isEmpty().withMessage('Please enter old password').trim().withMessage('Please enter old password.'),
            this.check('new_password').not().isEmpty().withMessage('Please enter new password').trim().withMessage('Please enter new password.').custom((value, { req }) => {
                if (value == req.body.old_password) {
                    throw new Error('New Password and Old Password should not be same.');
                }
                return true;
            })
                .withMessage('New Password and Old Password should not be same.'),
            this.check('confirm_password').not().isEmpty().withMessage('Please provide confirm password.').trim().withMessage('Please provide valid confirm password')
                .custom((value, { req }) => {
                    if (value !== req.body.new_password) {
                        throw new Error('New Password and Confirm Password do not match.');
                    }
                    return true;
                })
                .withMessage('New Password and Confirm Password do not match.'),
        ];
    }
    /* User add new member Api Validation */
    addNewMemberValidationRule() {
        return [
            this.check('email').trim().not().isEmpty().withMessage('Please provide a email address.').isEmail().withMessage('Please provide a valid email address.'),
            this.check('first_name').trim().not().isEmpty().withMessage('Please provide your first name.'),
            this.check('last_name').trim().not().isEmpty().withMessage('Please provide your last name.'),
            this.check('phone').trim().not().isEmpty().withMessage('Please provide your phone number.').isMobilePhone().withMessage('Please Provide a valid phone Number'),
            this.check('countryCode').trim().not().isEmpty().withMessage('Please choose country code.'),
        ];
    }

};

module.exports = new UserValidationHandler()
