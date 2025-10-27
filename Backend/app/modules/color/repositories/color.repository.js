const mongoose = require('mongoose');
const Color = require('../models/color.model');
const baseRepo = require('../../../config/baseRepository');

class ColorRepository extends baseRepo {
    constructor() {
        super(Color);
    }

    getAll = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "isDeleted": false });

            if (_.isObject(req.body.search) && _.has(req.body.search, 'value')) {
                and_clauses.push({
                    $or: [
                        { 'hexcode': { $regex: req.body.search.value.trim(), $options: 'i' } },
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

            let aggregate = Color.aggregate([
                {
                    $project: {
                        '_id': '$_id',
                        'hexcode': '$hexcode',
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

            let allUsers = await Color.aggregatePaginate(aggregate, options);

            return allUsers;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }

    getAllColor = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "isDeleted": false });

            conditions['$and'] = and_clauses;

            let aggregate = Color.aggregate([
                { $match: conditions },
            ]);

            let options = { page: req.query.page, limit: req.query.perpage };

            let allUsers = await Color.aggregatePaginate(aggregate, options);

            return allUsers;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }

    getCount = async (params) => {
        try {
            let count = await Color.countDocuments(params);
            if (!count) {
                return null;
            }
            return count;
        } catch (e) {
            return e;
        }
    }
}

module.exports = new ColorRepository();