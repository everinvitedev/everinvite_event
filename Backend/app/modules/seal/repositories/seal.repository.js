const mongoose = require('mongoose');
const Seal = require('../models/seal.model');
const baseRepo = require('../../../config/baseRepository');

class SealRepository extends baseRepo {
    constructor() {
        super(Seal);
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

            let aggregate = Seal.aggregate([
                { $match: conditions },
                sortOperator
            ]);

            let options = { page: req.body.page, limit: req.body.length };

            let allBrands = await Seal.aggregatePaginate(aggregate, options);

            return allBrands;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }
    getAllBrandList = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "isDeleted": false });

            conditions['$and'] = and_clauses;

            let aggregate = Seal.aggregate([
                { $match: conditions }
            ]);

            let options = { page: req.query.page, limit: req.query.perpage };

            let allBrands = await Seal.aggregatePaginate(aggregate, options);

            return allBrands;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }

    getCount = async (params) => {
        try {
            let count = await Seal.countDocuments(params);
            if (!count) {
                return null;
            }
            return count;
        } catch (e) {
            return e;
        }
    }
}

module.exports = new SealRepository();