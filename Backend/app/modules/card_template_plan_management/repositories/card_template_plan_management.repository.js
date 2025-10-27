const mongoose = require('mongoose');
const TemplatePlan = require('../models/card_template_plan_mangement.model');
const baseRepo = require('../../../config/baseRepository');

class TemplatePlanRepository extends baseRepo {
    constructor() {
        super(TemplatePlan);
    }

    getAll = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "isDeleted": false });

            if (_.isObject(req.body.search) && _.has(req.body.search, 'value')) {
                and_clauses.push({
                    $or: [
                        { 'plan_name': { $regex: req.body.search.value.trim(), $options: 'i' } },
                        { 'price': { $regex: req.body.search.value.trim(), $options: 'i' } },
                        { 'price_per_guest': { $regex: req.body.search.value.trim(), $options: 'i' } },
                        { 'guest_limit': { $regex: req.body.search.value.trim(), $options: 'i' } },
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

            let aggregate = TemplatePlan.aggregate([
                {
                    $addFields: {
                        price: { $toString: "$price" },
                        guest_limit: { $toString: "$guest_limit" },
                        price_per_guest: { $toString: "$price_per_guest" },
                    }
                },
                {
                    $project: {
                        "_id": 1,
                        "plan_name": 1,
                        "price": 1,
                        "guest_limit": 1,
                        "price_per_guest": 1,
                        "free_thank_you_cards": 1,
                        "status": 1,
                        "isDeleted": 1
                    }
                },
                { $match: conditions },
                sortOperator
            ]);

            let options = { page: req.body.page, limit: req.body.length };

            let allUsers = await TemplatePlan.aggregatePaginate(aggregate, options);
            return allUsers;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }
}

module.exports = new TemplatePlanRepository();