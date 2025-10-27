const mongoose = require("mongoose");
const fs = require("fs");
const giftCardRepo = require("gift_card/repositories/gift_card.repository");
const express = require("express");
const routeLabel = require("route-label");
const router = express.Router();
const namedRouter = routeLabel(router);



class giftCardController {
    constructor() {
        this.gift_card = [];
    }



    /* @Method: create
      // @Description: faq create screen
      */
    async create(req, res) {
        try {
            res.render('gift_card/views/add.ejs', {
                page_name: "gift-card-management",
                page_title: "Add Gift Card",
                user: req.user,
            });
        } catch (e) {
            throw ({ message: e.message });
        }
    }



    /*  @Method: insert
          @Description: save faq
     */
    async insert(req, res) {
        try {
            if (req.files && req.files.length) {
                req.files.forEach((file) => {
                    req.body[file.fieldname] = file.filename;
                });
            }

            let saveData = await giftCardRepo.save(req.body);

            if (!_.isEmpty(saveData) && saveData._id) {
                req.flash('success', 'Gift card added successfully!');
                res.redirect(namedRouter.urlFor('gift-card.list'));
            } else {
                req.flash('error', 'Gift card not added!');
                res.redirect(namedRouter.urlFor('gift-card.create'));
            }
        } catch (err) {
            return res.status(500).send({ message: err.message });;
        }
    }




    async edit(req, res) {
        try {
            let result = {};
            let mtInfo = await giftCardRepo.getById(mongoose.Types.ObjectId(req.params.id));

            if (!_.isEmpty(mtInfo)) {

                result.gift_card_data = mtInfo;

                res.render('gift_card/views/edit.ejs', {
                    page_name: 'gift-card-management',
                    page_title: 'Edit Gift Card',
                    user: req.user,
                    response: result,
                });
            } else {
                req.flash('error', "Sorry, gift card not found!");
                res.redirect(namedRouter.urlFor('gift-card.list'));
            }
        } catch (e) {
            return res.status(500).send({ message: e.message });
        }
    };




    /* @Method: list
      // @Description: To get all the faq from DB
      */
    async list(req, res) {
        try {
            let status = "";
            if (req.query.status) {
                status = req.query.status;
            }

            res.render("gift_card/views/list.ejs", {
                page_name: "gift-card-management",
                page_title: "Gift Card Management",
                user: req.user,
                status,
            });
        } catch (e) {
            return res.status(500).send({ message: e.message });
        }
    }




    /* @Method: getAllfaq
      // @Description: To get all the Gift cards from DB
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

            let faqData = await giftCardRepo.getAll(req);

            let data = {
                recordsTotal: faqData.total,
                recordsFiltered: faqData.total,
                data: faqData.docs,
            };

            return {
                status: 200,
                data: data,
                message: `Data fetched successfully.`,
            };
        } catch (e) {
            return { status: 500, data: [], message: e.message };
        }
    }



    /* @Method: update
      // @Description: Gift Card update action
      */
    async update(req, res) {
        try {
            const faqId = mongoose.Types.ObjectId(req.body.id);

            if (req.files && req.files.length) {
                req.files.forEach((file) => {
                    req.body[file.fieldname] = file.filename;
                });
            }

            let faqIdUpdate = await giftCardRepo.updateById(req.body, faqId);

            if (faqIdUpdate && faqIdUpdate._id) {
                req.flash('success', "Gift Card Updated Successfully");
                res.redirect(namedRouter.urlFor('gift-card.edit'));
            } else {
                req.flash('error', "Failed to update gift card at this moment!");
                res.redirect(namedRouter.urlFor('gift-card.edit'));
            }
        } catch (e) {
            console.log(e);
            return res.status(500).send({ message: e.message });
        }
    }




    /*
         @Method: statusChange
         @Description: Change The status Of Gift Card
     
     */
    async statusChange(req, res) {
        try {
            let faqInfo = await giftCardRepo.getById(req.params.id);
            if (!_.isEmpty(faqInfo)) {
                let faqStatus = req.query.status;
                let faqStatusUpdate = await giftCardRepo.updateById({ status: faqStatus }, req.params.id);
                if (!_.isEmpty(faqStatusUpdate) && faqStatusUpdate._id) {
                    req.flash("success", "Gift card status has been changed successfully");
                } else {
                    req.flash('error', "Something went wrong!");
                }
                if (req.query.path) {
                    res.redirect(req.query.path);
                } else {
                    res.redirect(namedRouter.urlFor('gift-card.list'));
                }
            } else {
                req.flash("error", "Something went wrong!");
                res.redirect(namedRouter.urlFor("gift-card.list"));
            }
        } catch (err) {
            return res.status(500).send({ message: err.message });
        }
    };




    /* @Method: delete
    // @Description: faq Delete
    */
    async delete(req, res) {
        try {
            let faqDelete = await giftCardRepo.updateById({ "isDeleted": true }, req.params.id);

            if (!_.isEmpty(faqDelete) && faqDelete._id) {
                req.flash('success', 'Gift Card has been deleted successfully');
                res.redirect(namedRouter.urlFor('gift-card.list'));
            } else {
                req.flash('error', 'Failed to delete gift card at this moment!');
                res.redirect(namedRouter.urlFor('gift-card.list'));
            }
        } catch (e) {
            return res.status(500).send({ message: e.message });
        }
    };


};

module.exports = new giftCardController();