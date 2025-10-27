const mongoose = require('mongoose');
const ShowOnly = require('../models/show_only.model');
const baseRepo = require('../../../config/baseRepository');

class ShowOnlyRepository extends baseRepo {
    constructor() {
        super(ShowOnly);
    }

    getAll = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "isDeleted": false });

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

            let aggregate = ShowOnly.aggregate([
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

            let allBrands = await ShowOnly.aggregatePaginate(aggregate, options);

            return allBrands;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }

    getAllShowOnly = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "status": "Active", "isDeleted": false });

            conditions['$and'] = and_clauses;
            let aggregate = ShowOnly.aggregate([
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

            let allShowOnly = await ShowOnly.aggregatePaginate(aggregate, options);

            return allShowOnly;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }


    getCount = async (params) => {
        try {
            let count = await ShowOnly.countDocuments(params);
            if (!count) {
                return null;
            }
            return count;
        } catch (e) {
            return e;
        }
    }
}

module.exports = new ShowOnlyRepository();