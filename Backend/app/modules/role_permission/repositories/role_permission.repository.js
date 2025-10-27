const mongoose = require('mongoose');
const RolePermission = require('../models/role_permission.model');
const baseRepo = require('../../../config/baseRepository');

class RolePermissionRepository extends baseRepo {
    constructor() {
        super(RolePermission);
    }

    getAll = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "isDeleted": false });

            if (_.isObject(req.body.search) && _.has(req.body.search, 'value')) {
                and_clauses.push({
                    $or: [
                        { 'role': { $regex: req.body.search.value.trim(), $options: 'i' } },
                    ]
                });
            }

            // if (req.body.columns && req.body.columns.length) {
            //     let statusFilter = _.findWhere(req.body.columns, { data: 'status' });
            //     if (statusFilter && statusFilter.search && statusFilter.search.value) {
            //         and_clauses.push({
            //             "status": statusFilter.search.value
            //         });
            //     }
            // }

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

            let aggregate = RolePermission.aggregate([

                {
                    $lookup: {
                        from: 'roles',
                        let: { role: '$role' },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ["$_id", "$$role"] }
                                        ]
                                    }
                                }
                            },
                        ],
                        as: 'role'
                    }
                },
                { $unwind: "$role" },
                {
                    $project: {
                        '_id': 1,
                        'role': '$role.roleDisplayName',
                        'status': 1,
                        'isDeleted': 1,
                        'createdAt': 1
                    }
                },
                { $match: conditions },
                sortOperator
            ]);

            let options = { page: req.body.page, limit: req.body.length };

            let allUsers = await RolePermission.aggregatePaginate(aggregate, options);

            return allUsers;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }
}

module.exports = new RolePermissionRepository();