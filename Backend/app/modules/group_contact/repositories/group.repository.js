const mongoose = require('mongoose');
const Group = require('../models/group.model');
const baseRepo = require('../../../config/baseRepository');

class GroupRepository extends baseRepo {
    constructor() {
        super(Group);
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

            let aggregate = Group.aggregate([
                { $match: conditions },
                sortOperator
            ]);

            let options = { page: req.body.page, limit: req.body.length };

            let allUsers = await Group.aggregatePaginate(aggregate, options);

            return allUsers;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }

    getAllGroupList = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "isDeleted": false });

            conditions['$and'] = and_clauses;

            let aggregate = Group.aggregate([
                { $match: conditions },
                { $sort: { 'createdAt': -1 } }
            ]);

            let options = { page: req.query.page, limit: req.query.perpage };

            let allCategories = await Group.aggregatePaginate(aggregate, options);

            return allCategories;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }

    getAllGroupCategoryList = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({
                "isDeleted": false,
                "_id": mongoose.Types.ObjectId(req.query.group_id)
            });

            conditions['$and'] = and_clauses;

            let aggregate = Group.aggregate([
                { $match: conditions },
                {
                    $lookup: {
                        "from": "group_contacts",
                        "let": { groupId: "$_id" },
                        "pipeline": [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ["$group_id", "$$groupId"] },
                                            { $eq: ["$isDeleted", false] },
                                            { $eq: ["$status", "Active"] },
                                        ]
                                    }
                                }
                            },
                            {
                                $lookup: {
                                    "from": "user_contacts",
                                    "let": { groupId: "$contact" },
                                    "pipeline": [
                                        {
                                            $match: {
                                                $expr: {
                                                    $and: [
                                                        { $eq: ["$_id", "$$groupId"] },
                                                        { $eq: ["$isDeleted", false] },
                                                        { $eq: ["$status", "Active"] },
                                                    ]
                                                }
                                            }
                                        },
                                    ],
                                    'as': "user_contacts"
                                }
                            },
                            {
                                $unwind: {
                                    path: "$user_contacts",
                                    preserveNullAndEmptyArrays: true
                                }
                            },
                        ],
                        'as': "group_contacts"
                    }
                },
                {
                    $unwind: {
                        path: "$group_contacts",
                        preserveNullAndEmptyArrays: true
                    }
                },
                {
                    $match: {
                        "group_contacts.user_contacts._id": { $exists: true } // Filter out empty objects
                    }
                },
                {
                    $project: {
                        _id: "$group_contacts.user_contacts._id",
                        user_id: "$group_contacts.user_contacts.user_id",
                        first_name: "$group_contacts.user_contacts.first_name",
                        last_name: "$group_contacts.user_contacts.last_name",
                        fullName: "$group_contacts.user_contacts.fullName",
                        slug: "$group_contacts.user_contacts.slug",
                        phone: "$group_contacts.user_contacts.phone",
                        email: "$group_contacts.user_contacts.email",
                        status: "$group_contacts.user_contacts.status",
                        isDeleted: "$group_contacts.user_contacts.isDeleted",
                        createdAt: "$group_contacts.user_contacts.createdAt",
                        updatedAt: "$group_contacts.user_contacts.updatedAt",
                    }
                },
                { $sort: { 'createdAt': -1 } }
            ]);

            let options = { page: req.query.page, limit: req.query.perpage };

            let allCategories = await Group.aggregatePaginate(aggregate, options);

            return allCategories;
        } catch (e) {
            throw (e);
        }
    };

}

module.exports = new GroupRepository();