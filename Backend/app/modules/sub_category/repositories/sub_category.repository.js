const mongoose = require('mongoose');
const SubCategory = require('../models/sub_category.model');
const baseRepo = require('../../../config/baseRepository');

class SubCategoryRepository extends baseRepo {
    constructor() {
        super(SubCategory);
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
                        { 'category': { $regex: req.body.search.value.trim(), $options: 'i' } },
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

            if (req.body.columns && req.body.columns.length) {
                let statusFilter = _.findWhere(req.body.columns, { data: 'category' });
                if (statusFilter && statusFilter.search && statusFilter.search.value) {
                    and_clauses.push({
                        "category_id": mongoose.Types.ObjectId(statusFilter.search.value)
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

            let aggregate = SubCategory.aggregate([
                {
                    $lookup: {
                        from: "categories",
                        let: { categoryId: "$category_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ["$_id", "$$categoryId"] },
                                            { $eq: ["$isDeleted", false] },
                                            { $eq: ["$status", "Active"] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: 'category'
                    }
                },
                {
                    $unwind: {
                        path: "$category"
                    }
                },
                {
                    $project: {
                        '_id': '$_id',
                        'title': '$title',
                        'category_id': '$category._id',
                        'category': '$category.title',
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

            let allsubCategories = await SubCategory.aggregatePaginate(aggregate, options);

            return allsubCategories;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }

    getAllSubCategory = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "category_id": mongoose.Types.ObjectId(req.query.category_id), "status": "Active", "isDeleted": false });

            conditions['$and'] = and_clauses;

            let aggregate = SubCategory.aggregate([
                { $match: conditions },
                {
                    $lookup: {
                        "from": "template_managements",
                        let: { subcategoryId: "$_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ["$subcategory_id", "$$subcategoryId"] },
                                            { $eq: ["$isDeleted", false] },
                                            { $eq: ["$status", "Active"] }
                                        ]
                                    }
                                }
                            }
                        ],
                        'as': "template"
                    }
                },
                {
                    $addFields: {
                        templateCount: { $size: "$template" }  // Calculate the number of templates
                    }
                },
                {
                    $group: {
                        _id: "$_id",
                        category_id: { $first: "$category_id" },
                        title: { $first: "$title" },
                        slug: { $first: "$slug" },
                        image: { $first: "$image" },
                        status: { $first: "$status" },
                        isDeleted: { $first: "$isDeleted" },
                        createdAt: { $first: "$createdAt" },
                        templateCount: { $first: "$templateCount" }
                    }
                },
                { $sort: { "createdAt": -1 } }
            ]);

            let options = { page: req.query.page, limit: req.query.perpage };

            let allsubCategories = await SubCategory.aggregatePaginate(aggregate, options);

            return allsubCategories;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }



    getAllWithPagination = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "status": "Active", "isDeleted": false });

            conditions['$and'] = and_clauses;

            let aggregate = SubCategory.aggregate([
                { $match: conditions },
                {
                    $lookup: {
                        "from": "template_managements",
                        let: { subcategoryId: "$_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ["$subcategory_id", "$$subcategoryId"] },
                                            { $eq: ["$isDeleted", false] },
                                            { $eq: ["$status", "Active"] }
                                        ]
                                    }
                                }
                            }
                        ],
                        'as': "template"
                    }
                },
                {
                    $addFields: {
                        templateCount: { $size: "$template" }  // Calculate the number of templates
                    }
                },
                {
                    $group: {
                        _id: "$_id",
                        category_id: { $first: "$category_id" },
                        title: { $first: "$title" },
                        slug: { $first: "$slug" },
                        image: { $first: "$image" },
                        status: { $first: "$status" },
                        isDeleted: { $first: "$isDeleted" },
                        createdAt: { $first: "$createdAt" },
                        templateCount: { $first: "$templateCount" }
                    }
                },
                { $sort: { "createdAt": -1 } }
            ]);

            let options = { page: req.query.page, limit: req.query.perpage };

            let allsubCategories = await SubCategory.aggregatePaginate(aggregate, options);

            return allsubCategories;
        } catch (e) {
            throw (e);
        }
    }


}

module.exports = new SubCategoryRepository();