const mongoose = require('mongoose');
const License = require('../models/license.model');
const baseRepo = require('../../../config/baseRepository');

class LicenseRepository extends baseRepo {
    constructor() {
        super(License);
    }

    getAll = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "isDeleted": false });
            
            if (req.body.columns && req.body.columns.length) {
                let statusFilter = _.findWhere(req.body.columns, { data: 'status' });
                if (statusFilter && statusFilter.search && statusFilter.search.value) {
                    and_clauses.push({
                        "status": statusFilter.search.value
                    });
                }
            }

            if (_.isObject(req.body.search) && _.has(req.body.search, 'value')) {
                and_clauses.push({
                    $or: [
                        { 'title': { $regex: req.body.search.value.trim(), $options: 'i' } },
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

            let aggregate = License.aggregate([
                {
                    $project: {
                        '_id': '$_id',
                        'title': '$title',
                        'image': '$image',
                        'status': '$status',
                        'isDeleted': '$isDeleted',
                        'createdAt': '$createdAt'
                    }
                },
                { $match: conditions },
                sortOperator
            ]);

            let options = { page: req.body.page, limit: req.body.length };

            let allUsers = await License.aggregatePaginate(aggregate, options);

            return allUsers;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }
    getAllLicense = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "status": "Active", "isDeleted": false });

            conditions['$and'] = and_clauses;
            let aggregate = License.aggregate([
                { $match: conditions },
                {
                    $project: {
                        '_id': 1,
                        'category_id': 1,
                        'slug': 1,
                        'title': 1,
                        'status': 1,
                        'isDeleted': 1,
                        'createdAt': 1
                    }
                },
                {
                    $sort: {
                        "createdAt": -1
                    }
                }
            ]);

            let options = { page: req.query.page, limit: req.query.perpage };

            let allLicense = await License.aggregatePaginate(aggregate, options);

            return allLicense;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }
}

module.exports = new LicenseRepository();