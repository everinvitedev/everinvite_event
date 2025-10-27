const express = require('express');

const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const userController = require("../../modules/webservices/user.controller");
const multer = require('multer');
const fs = require('fs');
const UserValidationHandler = require("../../modules/user/validations/user-validation")
const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/user")) {
            fs.mkdirSync("./public/uploads/user");
        }
        if (!fs.existsSync("./public/uploads/user/profile_pic")) {
            fs.mkdirSync("./public/uploads/user/profile_pic");
        }
        callback(null, "./public/uploads/user/profile_pic");

    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "_" + file.originalname.replace(/\s/g, '_'));
    }
});
const uploadFile = multer({
    storage: Storage
});
const request_param = multer();

/**
 * @swagger
 * /user/signup:
 *   post:
 *     summary: Create User Account
 *     tags:
 *       - User
 *     produces:
 *       - application/json
 *     parameters:
 *         - name: body
 *           in: body
 *           description: 
 *           required: true
 *           schema:
 *             type: object
 *             required:
 *                 - first_name
 *                 - last_name
 *                 - email
 *                 - phone
 *                 - password
 *             properties:
 *                 first_name:
 *                     type: string
 *                 last_name:
 *                     type: string
 *                 email:
 *                     type: string
 *                 phone:
 *                     type: string
 *                 password:
 *                     type: string
 * 
 *     responses:
 *        200:
 *          description: Account created successfully!
 *        403:
 *          description: Account already exists
 *        400:
 *          description: Bad Request
 *        399:
 *          description: User email is not verified! Kindly proceed to the email verification
 *        500:
 *          description: Server Error
 */
//User signup Route
namedRouter.post('api.user.signup', '/user/signup', uploadFile.any(), userController.signup);



/**
 * @swagger
 * /user/social-signup:
 *   post:
 *     summary: Create User Social Account
 *     tags:
 *       - User
 *     produces:
 *       - application/json
 *     parameters:
 *       - name: body
 *         in: body
 *         description: The social account details for signup
 *         required: true
 *         schema:
 *           type: object
 *           required:
 *             - social_id
 *             - register_type
 *           properties:
 *             social_id:
 *               type: string
 *               description: The unique ID from the social provider
 *               example: "1234567890"
 *             register_type:
 *               type: string
 *               description: The type of registration, e.g., "Google", "Apple", "Normal"
 *               example: "Google"
 *     responses:
 *       200:
 *         description: Social Account created successfully!
 *       403:
 *         description: Account already exists
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Server Error
 */

//Uswer Social Sign Up

namedRouter.post('api.user.socialsignup', '/user/social-signup', request_param.any(), userController.socialSignup)

// /**
// * @swagger
// * /user/email-verify:
// *   post:
// *     summary: User email verified Process
// *     tags:
// *       - User
// *     produces:
// *       - application/json
// *     parameters:
// *         - name: body
// *           in: body
// *           description: 
// *           required: true
// *           schema:
// *             type: object
// *             required:
// *                 - id
// *             properties:
// *                 id:
// *                     type: string
// *
// *     responses:
// *        200:
// *          description: Email Verified Successfully! Welcome Onboard.
// *        400:
// *          description: Bad Request
// *        500:
// *          description: Server Error
// */


// namedRouter.post('api.user.email-verify', '/user/email-verify', request_param.any(), userController.emailVerify);



/**
 * @swagger
 * /user/signin:
 *   post:
 *     summary: Signin
 *     tags:
 *       - User
 *     produces:
 *       - application/json
 *     parameters:
 *       - name: body
 *         in: body
 *         description: User Account Signin
 *         required: true
 *         schema:
 *           type: object
 *           required:
 *             - email
 *             - password
 *             - userType
 *           properties:
 *             email:
 *               type: string
 *             password:
 *               type: string
 *             userType:
 *               type: string
 *           example:
 *             email: example@example.com
 *             password: password123
 *             
 *     responses:
 *       200:
 *         description: Logged in successfully!
 *       403:
 *         description: No account found!
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Server Error
 */

//User signin Route
namedRouter.post('api.user.signin', '/user/signin', request_param.any(), userController.signin);

/**
 * @swagger
 * /user/forget-password:
 *   post:
 *     summary: ForgetPassword
 *     tags:
 *       - User
 *     produces:
 *       - application/json
 *     parameters:
 *       - name: body
 *         in: body
 *         description: User Account forgetPassword
 *         required: true
 *         schema:
 *           type: object
 *           required:
 *             - email 
 *           properties:
 *             email:
 *               type: string
 *                 
 *     responses:
 *       200:
 *         description: Verification OTP code has been sent to your email. This OTP expires in 10 minutes.
 *       403:
 *         description: Oops, no user found with this email. Kindly proceed to signup!
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Server Error
 */

namedRouter.post('api.user.forgetPassword', '/user/forget-password', request_param.any(), userController.forgotPassword);




/**
 * @swagger
 * /user/forgot-password-verify-otp:
 *   post:
 *     summary: Verify Forgot Password OTP
 *     tags:
 *       - User
 *     produces:
 *       - application/json
 *     parameters:
 *       - name: body
 *         in: body 
 *         description: Forgot Password OTP Verify
 *         required: true
 *         schema:
 *             type: object
 *             required:
 *                 - email
 *                 - code
 *             properties:
 *                 email:
 *                     type: string
 *                 code:
 *                     type: string
 *     responses:
 *        200:
 *          description: A verification code has been sent to your email address
 *        400:
 *          description: Bad Request
 *        500:
 *          description: Server Error
 */
namedRouter.post('api.user.forgot.password.verify.otp', '/user/forgot-password-verify-otp', request_param.any(), userController.verifyForgotPasswordOTP);





/**
 * @swagger
 * /user/reset-password:
 *   post:
 *     summary: Reset Password
 *     tags:
 *       - User
 *     produces:
 *       - application/json
 *     parameters:
 *       - name: body
 *         in: body
 *         description: Account Reset Password
 *         required: true
 *         schema:
 *             type: object
 *             required:
 *                 - email
 *                 - new_password
 *             properties:
 *                 email:
 *                     type: string
 *                 new_password:
 *                     type: string
 *     responses:
 *        200:
 *          description: Password has been reset successfully!
 *        400:
 *          description: Bad Request
 *        500:
 *          description: Server Error
 */
namedRouter.post('api.user.resetPassword', '/user/reset-password', request_param.any(), userController.resetPassword);



namedRouter.all('/user*', auth.authenticateAPI);



/**
* @swagger
* /user/change-password:
*   post:
*     summary: Change the user password
*     tags:
*       - User
*     security:
*       - Token: []
*     produces:
*       - application/json
*     parameters:
*         - name: body
*           in: body
*           description: user password Change Password
*           required: true
*           schema:
*             type: object
*             required:
*                 - old_password
*                 - new_password
*                 - confirm_password
*             properties:
*                 old_password:
*                     type: string
*                 new_password:
*                     type: string
*                 confirm_password:
*                     type: string
*     responses:
*        200:
*          description: Password changed successfully. Please signin to continue.
*        400:
*          description: Bad Request
*        500:
*          description: Server Error
*/
namedRouter.post('api.user.changePassword', '/user/change-password', request_param.any(), userController.changePassword);

/**
* @swagger
* /user/update-profile:
*   post:
*     summary: Change user profile details
*     tags:
*       - User
*     security:
*       - Token: []
*     consumes:
*       - multipart/form-data
*     produces:
*       - application/json
*     parameters:
*       - name: fullName
*         in: formData
*         type: string
*         description: Full Name
*       - name: phone
*         in: formData
*         type: string
*         description: Phone
*       - name: email
*         in: formData
*         type: string
*         description: email
*       - name: profile_image
*         type: file
*         description: profile_image
*     responses:
*        200:
*          description: Profile details updated successfully.
*        400:
*          description: Bad Request
*        403:
*          description: Forbidden
*        500:
*          description: Server Error
*/

namedRouter.post('api.user.updateProfile', '/user/update-profile', uploadFile.any(), userController.profileUpdate);

// namedRouter.post('api.user.completeProfile', '/user/complete-profile', uploadFile.any(), userController.completeProfile);


/**
  * @swagger
  * /user/profile:
  *   get:
  *     summary: Get user details
  *     tags:
  *       - User
  *     security:
  *       - Token: []
  *     produces:
  *       - application/json
  *     responses:
  *       200:
  *         description: Profile details fetched successfully.
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/
namedRouter.get('api.user.profile', '/user/profile', request_param.any(), userController.profile);

// /**
//  * @swagger
//  * /user/delete:
//  *   get:
//  *     summary: User Account Delete
//  *     tags:
//  *       - User
//  *     security:
//  *       - Token: []
//  *     produces:
//  *       - application/json
//  *     responses:
//  *        200:
//  *          description: Account Deleted Successfully
//  *        400:
//  *          description: Bad Request
//  */
// // User Account Delete route
// namedRouter.get('api.user.delete', '/user/delete', userController.delete);


/**
  * @swagger
  * /user/logout:
  *   get:
  *     summary: User Logout
  *     tags:
  *       - User
  *     security:
  *       - Token: []
  *     produces:
  *       - application/json
  *     responses:
  *       200:
  *         description: User Logged Out Successfully
  *       400:
  *         description: Bad Request
  *       500:
  *         description: Server Error
*/
// User Account Logout route
namedRouter.get('api.user.logout', '/user/logout', userController.logout);



module.exports = router;