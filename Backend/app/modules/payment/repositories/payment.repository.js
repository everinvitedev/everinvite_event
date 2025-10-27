const mongoose = require('mongoose');
const PaymentModel = require('../models/payment.model');
const perPage = config.other.pageLimit;

const paymentRepository = {

    getAll: async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "isDeleted": false });

            if (_.isObject(req.body.search) && _.has(req.body.search, 'value')) {
                and_clauses.push({
                    $or: [
                        { 'user_id': { $regex: req.body.search.value.trim(), $options: 'i' } },
                        { 'subscription_type': { $regex: req.body.search.value.trim(), $options: 'i' } },
                        { 'amount': { $regex: req.body.search.value.trim(), $options: 'i' } },
                        { 'payment_methode': { $regex: req.body.search.value.trim(), $options: 'i' } },
                    ]
                });
            }

            if (req.body.columns && req.body.columns.length) {
                let statusFilter = _.findWhere(req.body.columns, { data: 'payment_status' });
                if (statusFilter && statusFilter.search && statusFilter.search.value) {
                    and_clauses.push({
                        "payment_status": statusFilter.search.value
                    });
                }
            }

            conditions['$and'] = and_clauses;

            let sortOperator = { "$sort": {} };
            if (_.has(req.body, 'order') && req.body.order.length) {
                for (let order of req.body.order) {
                    let sortField = req.body.columns[+order.column].data;
                    if (order.dir == 'desc') {
                        var sortOrder = -1;
                    } else if (order.dir == 'asc') {
                        var sortOrder = 1;
                    }
                    sortOperator["$sort"][sortField] = sortOrder;
                }
            } else {
                sortOperator["$sort"]['_id'] = -1;
            }

            let aggregate = PaymentModel.aggregate([

                {
                    $addFields: {
                        amount: { $toString: "$amount" },
                        // total_revenue: { $toString: "$total_revenue" },
                        // payment_date: { $toString: "$payment_date" }
                    }
                },
                {
                    $project: {
                        "_id": 1,
                        "user_id": 1,
                        "subscription_type": 1,
                        "amount": 1,
                        "payment_status": 1,
                        "payment_date": 1,
                        "payment_methode": 1,
                        "isDeleted": 1
                    }
                },
                { $match: conditions },
                sortOperator
            ]);
            let options = { page: req.body.page, limit: req.body.length };
            let allCms = await PaymentModel.aggregatePaginate(aggregate, options);

            return allCms;
        } catch (e) {
            throw (e);
        }
    },

    getById: async (id) => {
        try {
            let datas = await PaymentModel.findById(id).lean().exec();
            if (!datas) {
                return null;
            }
            return datas;

        } catch (e) {
            return e;
        }
    },

    getByField: async (params) => {
        try {
            let datas = await PaymentModel.findOne(params).exec();
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            return e;
        }
    },

    getDistinctDocument: async (field, params) => {
        try {
            let datas = await PaymentModel.distinct(field, params);
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            return e;
        }
    },

    getAllByField: async (params) => {
        try {
            let datas = await PaymentModel.find(params).exec();
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            return e;
        }
    },

    getCmsCount: async (params) => {
        try {
            let count = await PaymentModel.countDocuments(params);
            if (!count) {
                return null;
            }
            return count;
        } catch (e) {
            return e;
        }

    },

    save: async (data) => {
        try {
            let datas = await PaymentModel.create(data);
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            return e;
        }
    },

    delete: async (id) => {
        try {
            let datas = await PaymentModel.findById(id);
            if (datas) {
                let deleted = await PaymentModel.deleteOne({ _id: id }).exec();
                if (!deleted) {
                    return null;
                }
                return deleted;
            }
        } catch (e) {
            throw e;
        }
    },

    updateById: async (data, id) => {
        try {
            let datas = await PaymentModel.findByIdAndUpdate(id, data, { new: true });
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            return e;
        }
    }

};

module.exports = paymentRepository;