const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const cardBookingController = require('webservices/card_booking.controller');
const multer = require('multer');
const fs = require('fs');
const request_param = multer();



namedRouter.all('/card-booking*', auth.authenticateAPI);



/**
 * @swagger
 * /card-booking/add:
 *   post:
 *     summary: Add a Card Booking
 *     tags:
 *       - Booking
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     parameters:
 *       - name: body
 *         in: body
 *         description: Add a card booking
 *         required: true
 *         schema:
 *             type: object
 *             required:
 *                 - vehicle_category_id
 *                 - vehicle_id
 *                 - isFullTankRequired
 *                 - full_tank_price
 *                 - isExcessInsuranceRequired
 *                 - excess_insurance_price
 *                 - isDashcamRequired
 *                 - booking_price
 *                 - dashcam_price
 *                 - user_card_id
 *                 - cvv
 *             properties:
 *                 vehicle_category_id:
 *                     type: string
 *                 vehicle_id:
 *                     type: string
 *                 isFullTankRequired:
 *                     type: boolean
 *                 full_tank_price:
 *                     type: number
 *                 isExcessInsuranceRequired:
 *                     type: boolean
 *                 excess_insurance_price:
 *                     type: number
 *                 isDashcamRequired:
 *                     type: boolean
 *                 booking_price:
 *                     type: number
 *                 dashcam_price:
 *                     type: number
 *                 user_card_id:
 *                     type: string
 *                 cvv:
 *                     type: string
 *     responses:
 *        200:
 *          description: Booking added successfully!
 *        400:
 *          description: Bad Request
 *        500:
 *          description: Server Error
 */
namedRouter.post('api.card-booking.add', '/card-booking/add', request_param.any(), cardBookingController.addCardBooking);





/**
 * @swagger
 * /card-booking/list:
 *   get:
 *     summary: List of Card Bookings (Active/Closed)
 *     tags:
 *       - Booking
 *     security:
 *       - Token: []
 *     produces:
 *       - application/json
 *     parameters:
 *       - name: body
 *         in: body
 *         description: List of card bookings
 *         required: true
 *         schema:
 *             type: object
 *             required:
 *                 - vehicle_category_id
 *                 - vehicle_id
 *                 - isFullTankRequired
 *                 - full_tank_price
 *                 - isExcessInsuranceRequired
 *                 - excess_insurance_price
 *                 - isDashcamRequired
 *                 - booking_price
 *                 - dashcam_price
 *                 - user_card_id
 *                 - cvv
 *             properties:
 *                 vehicle_category_id:
 *                     type: string
 *                 vehicle_id:
 *                     type: string
 *                 isFullTankRequired:
 *                     type: boolean
 *                 full_tank_price:
 *                     type: number
 *                 isExcessInsuranceRequired:
 *                     type: boolean
 *                 excess_insurance_price:
 *                     type: number
 *                 isDashcamRequired:
 *                     type: boolean
 *                 booking_price:
 *                     type: number
 *                 dashcam_price:
 *                     type: number
 *                 user_card_id:
 *                     type: string
 *                 cvv:
 *                     type: string
 *     responses:
 *        200:
 *          description: Booking added successfully!
 *        400:
 *          description: Bad Request
 *        500:
 *          description: Server Error
 */
namedRouter.get('api.card-booking.list', '/card-booking/list', request_param.any(), cardBookingController.listOfCardBookings);




namedRouter.get('api.card-booking.multiple.list', '/card-booking/multiple/list', request_param.any(), cardBookingController.listOfMultipleCardBookings);



namedRouter.get('api.card-booking.history.list', '/card-booking/history/list', request_param.any(), cardBookingController.listOfCardBookingsHistory);




module.exports = router;