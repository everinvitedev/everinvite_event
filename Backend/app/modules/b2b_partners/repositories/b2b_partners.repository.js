const mongoose = require('mongoose');
const BusinessPartners = require('../models/b2b_partners.model');
const baseRepo = require('../../../config/baseRepository');
const { statSync } = require('fs');

class BusinessPartnersRepository extends baseRepo {
    constructor() {
        super(BusinessPartners);
    }

    getAll = async (req, status) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "isDeleted": false });

            if (_.isObject(req.body.search) && _.has(req.body.search, 'value')) {
                and_clauses.push({
                    $or: [
                        { 'name': { $regex: req.body.search.value.trim(), $options: 'i' } },
                        { 'email': { $regex: req.body.search.value.trim(), $options: 'i' } },
                        { 'phone': { $regex: req.body.search.value.trim(), $options: 'i' } },
                        { 'promo_code': { $regex: req.body.search.value.trim(), $options: 'i' } },
                        { 'validity_end_date': { $regex: req.body.search.value.trim(), $options: 'i' } },
                    ]
                });
            }

            if (req.body.columns && req.body.columns.length) {
                let statusFilter = _.findWhere(req.body.columns, { data: 'status' });
                if (statusFilter && statusFilter.search && statusFilter.search.value) {
                    and_clauses.push({
                        "status": statusFilter.search.value
                    });
                }
            }

            conditions['$and'] = and_clauses;

            let sortOperator = { "$sort": { 'createdAt': -1 } };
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

            let aggregate = BusinessPartners.aggregate([
                {
                    $match: { 'status': status }
                },
                {
                    $project: {
                        '_id': '$_id',
                        'name': '$name',
                        'email': '$email',
                        'phone': '$phone',
                        'promo_code': '$promo_code',
                        'validity_end_date': { $dateToString: { format: "%m-%d-%Y", date: "$validity_end_date" } },
                        'status': '$status',
                        'isDeleted': '$isDeleted',
                        'createdAt': '$createdAt'
                    }
                },
                { $match: conditions },
                sortOperator
            ]);

            let options = { page: req.body.page, limit: req.body.length };

            let allUsers = await BusinessPartners.aggregatePaginate(aggregate, options);

            return allUsers;
        } catch (e) {
            throw (e);
        }
    }

    updateById = async (id, data) => {
        try {
            let cms = await BusinessPartners.findByIdAndUpdate(id, data, { new: true });
            if (!cms) {
                return null;
            }
            return cms;
        } catch (e) {
            throw e;
        }
    }


    getCount = async (params) => {
        try {
            let count = await BusinessPartners.countDocuments(params);
            if (!count) {
                return null;
            }
            return count;
        } catch (e) {
            return e;
        }
    }
}

module.exports = new BusinessPartnersRepository();