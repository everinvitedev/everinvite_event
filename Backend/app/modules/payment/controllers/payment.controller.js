const paymentRepo = require('../repositories/payment.repository');
const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const mongoose = require('mongoose');


class PaymentController {
    constructor() {
        this.payment = [];
    }

    /* @Method: list
    // @Description: View for all the payment from DB
    */

    async list(req, res) {
        try {
            let status = '';
            if (req.query.status) {
                status = req.query.status;
            }
            res.render("payment/views/list.ejs", {
                page_name: "paymeny-management",
                page_title: "Payment List",
                user: req.user,
                status
            });
        } catch (e) {
            return res.status(500).send({
                message: e.message,
            });
        }
    }
    /* @Method: edit
    // @Description: To get all the about us from DB
    */
    async edit(req, res) {
        try {
            const getaboutUsData = await paymentRepo.getByField({ "isDeleted": false, "status": "Active" });
            res.render('aboutUs/views/edit.ejs', {
                page_name: 'about-us-management',
                page_title: 'About Us Edit',
                user: req.user,
                response: getaboutUsData
            });
        } catch (e) {
            return res.status(500).send({ message: e.message });
        }
    };

    /* @Method: getAll
    // @Description: To get all the about us from DB action
    */
    async getAll(req, res) {
        try {
            let start = parseInt(req.body.start);
            let length = parseInt(req.body.length);
            let currentPage = 1;
            if (start > 0) {
                currentPage = parseInt((start + length) / length);
            }
            req.body.page = currentPage;
            let aboutUs = await paymentRepo.getAll(req);
            let data = {
                "recordsTotal": aboutUs.total,
                "recordsFiltered": aboutUs.total,
                "data": aboutUs.docs
            };
            return {
                status: 200,
                data: data,
                message: `Data fetched successfully.`
            };
        } catch (e) {
            return { status: 500, data: [], message: e.message };
        }
    };

    /* @Method: update
    // @Description: aboutUs update action
    */
    async update(req, res) {
        try {

            const aboutUsId = mongoose.Types.ObjectId(req.body.id);
            if (req.files && req.files.length) {
                for (let file of req.files) {
                    req.body[file.fieldname] = file.filename;
                }
            }


            let aboutUsUpdate = await paymentRepo.updateById(req.body, aboutUsId)
            if (aboutUsUpdate && aboutUsUpdate._id) {
                req.flash('success', "About Us Updated Successfully");
            } else {
                req.flash('error', "Failed to update About Us content!");
            }
            res.redirect(namedRouter.urlFor('about-us.edit'));
        } catch (e) {
            console.log(e);
            return res.status(500).send({ message: e.message });
        }
    };

}

module.exports = new PaymentController();