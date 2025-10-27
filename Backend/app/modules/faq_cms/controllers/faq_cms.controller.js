const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const querystring = require('querystring');
const fs = require('fs');
const faqcmsRepo = require('../repositories/faq_cms.repository');
const mongoose = require('mongoose');
const slug = require('slugify');
class FaqCmsController {
    constructor() { }

    /**
     * @Method list
     * @Description To Show The FAQ  Listing Page
    */
    async list(req, res) {
        try {
            let status = '';
            if (req.query.status) {
                status = req.query.status;
            }

            let data = await faqcmsRepo.getStats(req);
            res.render('faq_cms/views/list', {
                page_name: 'FAQ-cms-managements',
                page_title: 'FAQ List',
                user: req.user,
                status,
                data
            })
        } catch (err) {

            throw err;
        }
    }

    /**
     * @Method getAll
     * @Description Get All FAQ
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
            let faq = await faqcmsRepo.getAll(req);
            let data = {
                "recordsTotal": faq.total,
                "recordsFiltered": faq.total,
                "data": faq.docs
            };
            return {
                status: 200,
                data: data,
                message: `Data fetched successfully.`
            };
        } catch (err) {
            return {
                status: 500,
                data: [],
                message: err.message
            };
        }
    };

    /**
     * @Method create
     * @Description To Show The Add FAQ Form
    */
    async create(req, res) {
        try {
            let allData = await faqcmsRepo.getAllByField({
                isDeleted: false,
                status: 'Active',
                parentCategory: null

            });
            res.render('faq_cms/views/add', {
                page_name: 'FAQ-cms-managements',
                page_title: 'FAQ Add',
                allData,
                user: req.user,
            })
        } catch (err) {

            throw err;
        }
    }

    /**
     * @Method insert
     * @Description To Insert FAQ  Data To Collection
    */
    async insert(req, res) {
        try {
            let status = '';
            if (req.query.status) {
                status = req.query.status;
            }
            req.body.question = req.body.question.trim();
            req.body.answer = req.body.answer.trim();
            if (_.isEmpty(req.body.question) || _.isEmpty(req.body.answer)) {
                req.flash('error', 'Field Should Not Be Empty!');
                res.redirect(namedRouter.urlFor('faq-cms.create'));
            } else {
                let isQuestionExists = await faqcmsRepo.getByField({ 'question': { $regex: "^" + req.body.question.trim() + "$", $options: "i" }, isDeleted: false });
                if (!_.isEmpty(isQuestionExists)) {
                    req.flash('error', 'FAQ Question Already Exists!');
                    res.redirect(namedRouter.urlFor('faq-cms.create'));
                } else {
                    const slug_data = slug(req.body.question.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
                    req.body.slug = slug_data;
                    let saveData = await faqcmsRepo.save(req.body);
                    if (!_.isEmpty(saveData) && saveData._id) {
                        req.flash('success', 'FAQ Added Successfully!');
                        res.redirect(namedRouter.urlFor('faq-cms.list'));
                    } else {
                        req.flash('error', 'FAQ Not Added Successfully!');
                        res.redirect(namedRouter.urlFor('faq-cms.create'));
                    }
                }
            }
        } catch (err) {

            throw err;
        }
    }

    /**
     * @Method edit
     * @Description To Show The Edit Form
    */
    async edit(req, res) {
        try {
            let faqData = await faqcmsRepo.getById(req.params.id);

            if (!_.isEmpty(faqData)) {
                res.render('faq_cms/views/edit', {
                    page_name: 'FAQ-cms-managements',
                    page_title: 'FAQ Edit',
                    user: req.user,
                    response: faqData,
                })
            } else {
                req.flash('error', 'FAQ Cms Not Found!');
                res.redirect(namedRouter.urlFor('faq-cms.list'));
            }
        } catch (err) {

            throw err;
        }
    }

    /**
     * @Method update
     * @Description To Update Data
    */
    async update(req, res) {
        try {

            req.body.question = req.body.question.trim();
            req.body.answer = req.body.answer.trim();
            if (_.isEmpty(req.body.question) || _.isEmpty(req.body.answer)) {
                req.flash('error', 'Field Should Not Be Empty!');
                res.redirect(namedRouter.urlFor('faq-cms.edit', req.body.id));
            } else {
                const faqId = mongoose.Types.ObjectId(req.body.id);
                const slug_data = slug(req.body.question.split(' ').slice(0, 3).join(' '), { lower: true, replacement: '_' });
                req.body.slug = slug_data;
                let isQuestionExists = await faqcmsRepo.getByField({ 'question': { $regex: "^" + req.body.question.trim() + "$", $options: "i" }, _id: { $ne: faqId }, isDeleted: false });
                if (!_.isEmpty(isQuestionExists)) {
                    req.flash('error', 'Question Already Exists!');
                    res.redirect(namedRouter.urlFor('faq-cms.edit', { id: faqId }));
                } else {
                    let faqDataUpdate = await faqcmsRepo.updateById(req.body, faqId)
                    if (!_.isEmpty(faqDataUpdate) && faqDataUpdate._id) {
                        req.flash('success', "FAQ Updated Successfully");
                        res.redirect(namedRouter.urlFor('faq-cms.list'));
                    } else {
                        req.flash('error', "FAQ Failed To Update!");
                        res.redirect(namedRouter.urlFor('faq-cms.list'));
                    }
                }
            }
        } catch (err) {

            throw err;
        }
    }

    /**
     * @Method statusChange
     * @Description To Change The Status
    */
    async statusChange(req, res) {
        try {
            let data = await faqcmsRepo.getById(req.params.id);
            if (!_.isEmpty(data)) {
                let dataStatus = data.status == "Active" ? "Inactive" : "Active";
                await faqcmsRepo.updateById({ status: dataStatus }, req.params.id);

                req.flash("success", "Status Has Been Changed Successfully");
                res.redirect(namedRouter.urlFor("faq.list"));
            }

        } catch (err) {

            throw err;
        }
    };

    /**
     * @Method delete
     * @Description Delete Data
    */
    async delete(req, res) {
        try {
            let faqcmsData = await faqcmsRepo.getById(req.params.id);
            if (!_.isEmpty(faqcmsData)) {
                let faqcmsDelete = await faqcmsRepo.updateById({ "isDeleted": true }, faqcmsData._id);
                if (!_.isEmpty(faqcmsDelete) && faqcmsDelete._id) {
                    req.flash('success', 'FAQ Deleted Successfully');
                    res.redirect(namedRouter.urlFor('faq-cms.list'));
                } else {
                    req.flash('error', "Sorry FAQ Not Deleted");
                    res.redirect(namedRouter.urlFor('faq-cms.list'));
                }
            } else {
                req.flash('error', "Sorry FAQ not found");
                res.redirect(namedRouter.urlFor('faq-cms.list'));
            }
        } catch (err) {
            throw err;
        }
    };
}

module.exports = new FaqCmsController();