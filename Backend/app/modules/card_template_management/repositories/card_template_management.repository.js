const mongoose = require('mongoose');
const Template = require('../models/card_template_mangement.model');
const baseRepo = require('../../../config/baseRepository');

class TemplateRepository extends baseRepo {
    constructor() {
        super(Template);
    }


    countDocuments = async (params) => {
        try {
            let data = await Template.countDocuments(params);

            return data;
        } catch (e) {
            throw (e);
        }
    }

    updateById = async (data, id) => {
        try {
            let datas = await Template.findByIdAndUpdate(id, data, { new: true });
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            throw e;
        }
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

            if (req.body.columns && req.body.columns.length) {
                let statusFilter = _.findWhere(req.body.columns, { data: 'category' });
                if (statusFilter && statusFilter.search && statusFilter.search.value) {
                    and_clauses.push({
                        "category_id": mongoose.Types.ObjectId(statusFilter.search.value)
                    });
                }
            }

            if (req.body.columns && req.body.columns.length) {
                let statusFilter = _.findWhere(req.body.columns, { data: 'type' });
                if (statusFilter && statusFilter.search && statusFilter.search.value) {
                    and_clauses.push({
                        "type": statusFilter.search.value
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

            let aggregate = Template.aggregate([
                {
                    $lookup: {
                        "from": "categories",
                        "let": { categoryId: "$category_id" },
                        "pipeline": [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ["$_id", "$$categoryId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                        ],
                        'as': "categories"
                    }
                },
                {
                    $unwind: { path: "$categories", preserveNullAndEmptyArrays: true }
                },
                {
                    $project: {
                        '_id': '$_id',
                        'title': '$title',
                        'category_id': '$categories._id',
                        'category': '$categories.title',
                        'type': '$type',
                        'thumbnail_image': '$thumbnail_image',
                        'status': '$status',
                        'isDeleted': '$isDeleted',
                        'createdAt': '$createdAt'
                    }
                },
                { $match: conditions },
                sortOperator
            ]);

            let options = { 'page': req.body.page, 'limit': req.body.length };

            let allTemplates = await Template.aggregatePaginate(aggregate, options);

            return allTemplates;
        } catch (e) {
            throw (e);
        }
    }

    getAllCardListByUser = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "status": "Active", "isDeleted": false });

            if (_.has(req.body, 'type') && req.body.type.trim() !== '') {
                and_clauses.push({
                    "type": req.body.type.trim()
                });
            }

            if (_.has(req.body, 'category_id') && req.body.category_id.trim() !== '') {
                and_clauses.push({
                    "category_id": { $eq: mongoose.Types.ObjectId(req.body.category_id) }
                });
            }

            if (_.has(req.body, 'sub_category') && req.body.sub_category.trim() !== '') {
                if (req.body.sub_category === "all") {
                    and_clauses.push({
                        "subcategory_id": { $ne: null }
                    });
                } else {    
                    and_clauses.push({
                        "subcategory_slug": { $eq: req.body.sub_category.trim() }
                    });
                }
            }

            if (_.has(req.body, 'envelope_id') && req.body.envelope_id.trim() !== '') {
                and_clauses.push({
                    "envelope_id": { $eq: mongoose.Types.ObjectId(req.body.envelope_id) }
                });
            }

            if (_.has(req.body, 'brand_id') && req.body.brand_id.trim() !== '') {
                and_clauses.push({
                    "brand_id": { $eq: mongoose.Types.ObjectId(req.body.brand_id) }
                });
            }

            if (_.has(req.body, 'theme_id') && req.body.theme_id.trim() !== '') {
                and_clauses.push({
                    "theme_id": { $eq: mongoose.Types.ObjectId(req.body.theme_id) }
                });
            }

            if (_.has(req.body, 'show_only_id') && req.body.show_only_id.trim() !== '') {
                and_clauses.push({
                    "show_only_id": { $eq: mongoose.Types.ObjectId(req.body.show_only_id) }
                });
            }

            if (_.has(req.body, 'variant') && req.body.variant.trim() !== '') {
                and_clauses.push({
                    "variant": { $eq: req.body.variant.trim() }
                });
            }

            let sortValue = {};

            if (_.has(req.body, 'sortby') && req.body.sortby.trim() !== '') {
                if (req.body.sortby === "Latest") {
                    sortValue = { createdAt: -1 };
                } else {
                    sortValue = { title: 1 };
                }
            }

            conditions['$and'] = and_clauses;

            let aggregate = Template.aggregate([
                {
                    $lookup: {
                        from: "envelopes",
                        let: { envelopeId: "$envelope_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$envelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    envelope_image: 1,
                                    envelope_color: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "envelope_data"
                    }
                },
                { $unwind: { path: "$envelope_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "textures",
                        let: { textureId: "$texture_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$textureId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    texture_image: 1,
                                    variant: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "texture_data"
                    }
                },
                { $unwind: { path: "$texture_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "favourite_cards",
                        let: { cardId: "$_id", userId: mongoose.Types.ObjectId(req.user) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ["$template_id", "$$cardId"] },
                                            { $eq: ["$isDeleted", false] },
                                            { $eq: ["$status", "Active"] },
                                            { $eq: ["$user_id", "$$userId"] }
                                        ]
                                    }
                                }
                            },
                            {
                                $unwind: {
                                    path: "$users",
                                    preserveNullAndEmptyArrays: true
                                }
                            }
                        ],
                        as: "favourite_cards"
                    }
                },
                {
                    $lookup: {
                        from: "sub_categories",
                        let: { subCategoryId: "$subcategory_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$subCategoryId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                        ],
                        as: "sub_category_data"
                    }
                },
                { $unwind: { path: "$sub_category_data", preserveNullAndEmptyArrays: true } },
                {
                    $addFields: {  subcategory_slug: "$sub_category_data.slug" }
                },
                { $match: conditions },
                { $sort: sortValue }
            ]);


            let options = { page: req.body.page, limit: req.body.perpage };

            let allTemplates = await Template.aggregatePaginate(aggregate, options);

            return allTemplates;
        } catch (e) {
            throw (e);
        }
    }




    getAllCardList = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "status": "Active", "isDeleted": false });

            if (_.has(req.body, 'type') && req.body.type.trim() !== '') {
                and_clauses.push({
                    "type": req.body.type.trim()
                });
            }

            if (_.has(req.body, 'category_id') && req.body.category_id.trim() !== '') {
                and_clauses.push({
                    "category_id": { $eq: mongoose.Types.ObjectId(req.body.category_id) }
                });
            }

            if (_.has(req.body, 'sub_category') && req.body.sub_category.trim() !== '') {
                if (req.body.sub_category === "all") {
                    and_clauses.push({
                        "subcategory_id": { $ne: null }
                    });
                } else {
                    and_clauses.push({
                        "subcategory_slug": { $eq: req.body.sub_category.trim() }
                    });
                }
            }

            if (_.has(req.body, 'envelope_id') && req.body.envelope_id.trim() !== '') {
                and_clauses.push({
                    "envelope_id": { $eq: mongoose.Types.ObjectId(req.body.envelope_id) }
                });
            }

            if (_.has(req.body, 'brand_id') && req.body.brand_id.trim() !== '') {
                and_clauses.push({
                    "brand_id": { $eq: mongoose.Types.ObjectId(req.body.brand_id) }
                });
            }

            if (_.has(req.body, 'theme_id') && req.body.theme_id.trim() !== '') {
                and_clauses.push({
                    "theme_id": { $eq: mongoose.Types.ObjectId(req.body.theme_id) }
                });
            }

            if (_.has(req.body, 'show_only_id') && req.body.show_only_id.trim() !== '') {
                and_clauses.push({
                    "show_only_id": { $eq: mongoose.Types.ObjectId(req.body.show_only_id) }
                });
            }

            if (_.has(req.body, 'variant') && req.body.variant.trim() !== '') {
                and_clauses.push({
                    "variant": { $eq: req.body.variant.trim() }
                });
            }

            let sortValue = {};

            if (_.has(req.body, 'sortby') && req.body.sortby.trim() !== '') {
                if (req.body.sortby === "Latest") {
                    sortValue = { createdAt: -1 };
                } else {
                    sortValue = { title: 1 };
                }
            }

            conditions['$and'] = and_clauses;

            let aggregate = Template.aggregate([
                {
                    $lookup: {
                        from: "envelopes",
                        let: { envelopeId: "$envelope_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$envelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    envelope_image: 1,
                                    envelope_color: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "envelope_data_admin"
                    }
                },
                { $unwind: { path: "$envelope_data_admin", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "sub_categories",
                        let: { subCategoryId: "$subcategory_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$subCategoryId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                        ],
                        as: "sub_category_data"
                    }
                },
                { $unwind: { path: "$sub_category_data", preserveNullAndEmptyArrays: true } },
                {
                    $addFields: {  subcategory_slug: "$sub_category_data.slug" }
                },
                {
                    $lookup: {
                        from: "textures",
                        let: { textureId: "$texture_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$textureId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    texture_image: 1,
                                    variant: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "texture_data_admin"
                    }
                },
                { $unwind: { path: "$texture_data_admin", preserveNullAndEmptyArrays: true } },
                { $match: conditions },
                {
                    $group: {
                        _id: "$_id",
                        title: { $first: "$title" },
                        slug: { $first: "$slug" },
                        file: { $first: "$file" },
                        upload_type: { $first: "$upload_type" },
                        category_id: { $first: "$category_id" },
                        subcategory_id: { $first: "$subcategory_id" },
                        envelope_data: { $first: "$envelope_data_admin" },
                        description: { $first: "$description" },
                        type: { $first: "$type" },
                        variant: { $first: "$variant" },
                        brand_id: { $first: "$brand_id" },
                        theme_id: { $first: "$theme_id" },
                        show_only_id: { $first: "$show_only_id" },
                        background_color: { $first: "$background_color" },
                        thumbnail_upload_type: { $first: "$thumbnail_upload_type" },
                        thumbnail_image: { $first: "$thumbnail_image" },
                        texture_data: { $first: "$texture_data_admin" },
                        card_text: { $first: "$card_text" },
                        createdAt: { $first: "$createdAt" },
                        status: { $first: "$status" },
                        isDeleted: { $first: "$isDeleted" },
                    }
                },
                { $sort: sortValue }
            ]);

            let options = { page: req.body.page, limit: req.body.perpage };

            let allTemplates = await Template.aggregatePaginate(aggregate, options);

            return allTemplates;
        } catch (e) {
            throw (e);
        }
    }

    getAllFeaturedList = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "isDeleted": false, "isfeature": true });

            conditions['$and'] = and_clauses;


            let aggregate = Template.aggregate([
                { $match: conditions },
            ]);

            let options = { page: req.body.page, limit: req.body.perpage };

            let allTemplates = await Template.aggregatePaginate(aggregate, options);

            return allTemplates;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }

    getSearchList = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({
                "isDeleted": false

            });
            if (_.has(req.query, 'search') && req.query.search.trim() !== '') {
                const searchValue = req.query.search.trim();
                and_clauses.push({
                    $or: [
                        { "title": { $regex: new RegExp(`^${searchValue}`, 'i') } },
                        { "type": { $regex: new RegExp(`^${searchValue}`, 'i') } },
                        { "categories.title": { $regex: new RegExp(`^${searchValue}`, 'i') } },
                        { "categories.sub_categories.title": { $regex: new RegExp(`^${searchValue}`, 'i') } }
                    ]
                });
            }
            conditions['$and'] = and_clauses;


            let aggregate = await Template.aggregate([
                {
                    $lookup: {
                        "from": "categories",
                        "let": { categoryId: "$category_id" },
                        "pipeline": [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ["$_id", "$$categoryId"] },
                                            { $eq: ["$isDeleted", false] },
                                            { $eq: ["$status", "Active"] },
                                        ]
                                    }
                                }
                            },
                            {
                                $lookup: {
                                    "from": "sub_categories",
                                    "let": { categoryId: "$_id" },
                                    "pipeline": [
                                        {
                                            $match: {
                                                $expr: {
                                                    $and: [
                                                        { $eq: ["$category_id", "$$categoryId"] },
                                                        { $eq: ["$isDeleted", false] },
                                                        { $eq: ["$status", "Active"] },
                                                    ]
                                                }
                                            }
                                        }
                                    ],
                                    'as': "sub_categories"
                                }
                            },
                            {
                                $unwind: {
                                    path: "$sub_categories",
                                    preserveNullAndEmptyArrays: true
                                }
                            },
                        ],
                        'as': "categories"
                    }
                },
                // {
                //     $unwind: {
                //         path: "$categories",
                //         preserveNullAndEmptyArrays: true
                //     }
                // },
                { $match: conditions },
                {
                    $group: {
                        _id: "$_id",
                        card: {
                            $first: {
                                "_id": "$_id",
                                "title": "$title",
                                "image": "$image",
                                "category_id": "$category_id",
                                "description": "$description",
                                "type": "$type",
                                "version": "$version",
                                "createdAt": "$createdAt",
                                "status": "$status",
                                "isDeleted": "$isDeleted"
                            }
                        },
                        categories: { $first: "$categories" },
                        sub_categories: { $first: "$categories.sub_categories" }
                    }
                },
                {
                    $project: {
                        card: 1,
                        categories: {
                            _id: 1,
                            title: 1,
                            slug: 1,
                            image: 1,
                            status: 1,
                            isDeleted: 1,
                            createdAt: 1,
                            updatedAt: 1,
                            link: 1,

                        },
                        sub_categories: 1
                    }
                },
                {
                    $sort: {
                        createdAt: -1,
                    }
                }
            ]);
            if (aggregate.length === 0) {
                return [];
            }
            return aggregate;
        } catch (e) {
            console.log("e------------------------", e);
            throw (e);
        }
    }




    getDetails = async (userId, cardEnvelopeId, templateId) => {
        try {
            let aggregate = await Template.aggregate([
                { $match: { "_id": templateId, "isDeleted": false } },
                {
                    $lookup: {
                        from: "categories",
                        let: { categoryId: "$category_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$categoryId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    title: 1,
                                    slug: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "category_data"
                    }
                },
                { $unwind: { path: "$category_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "envelopes",
                        let: { envelopeId: "$envelope_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$envelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    envelope_image: 1,
                                    envelope_color: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "envelope_data_admin"
                    }
                },
                { $unwind: { path: "$envelope_data_admin", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "textures",
                        let: { textureId: "$texture_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$textureId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    texture_image: 1,
                                    variant: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "texture_data_admin"
                    }
                },
                { $unwind: { path: "$texture_data_admin", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "upload_your_owns",
                        let: { templateId: "$_id", userId: mongoose.Types.ObjectId(userId), cardEnvelopeId: mongoose.Types.ObjectId(cardEnvelopeId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$template_id', "$$templateId"] },
                                            { $eq: ['$user_id', "$$userId"] },
                                            { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    file: 1,
                                    upload_type: 1,
                                    file_style: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "upload_your_own_data"
                    }
                },
                { $unwind: { path: "$upload_your_own_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "card_envelopes",
                        let: { templateId: "$_id", userId: mongoose.Types.ObjectId(userId), cardEnvelopeId: mongoose.Types.ObjectId(cardEnvelopeId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$template_id', "$$templateId"] },
                                            { $eq: ['$user_id', "$$userId"] },
                                            { $eq: ['$_id', "$$cardEnvelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: "card_envelope_data"
                    }
                },
                { $unwind: { path: "$card_envelope_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "envelopes",
                        let: { envelopeId: "$card_envelope_data.envelope_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$envelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    envelope_image: 1,
                                    envelope_color: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "envelope_data"
                    }
                },
                { $unwind: { path: "$envelope_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "seals",
                        let: { sealId: "$card_envelope_data.seal_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$sealId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    image: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "seal_data"
                    }
                },
                { $unwind: { path: "$seal_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "envelope_liners",
                        let: { linerId: "$card_envelope_data.envelope_liner_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$linerId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    liner_image: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "liner_data"
                    }
                },
                { $unwind: { path: "$liner_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "stamps",
                        let: { stampId: "$card_envelope_data.stamp_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$stampId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    stamp_image: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "stamp_data"
                    }
                },
                { $unwind: { path: "$stamp_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "card_backgrounds",
                        let: { cardEnvelopeId: mongoose.Types.ObjectId(cardEnvelopeId), userId: mongoose.Types.ObjectId(userId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ['$user_id', "$$userId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $lookup: {
                                    from: "textures",
                                    let: { textureId: "$texture_id" },
                                    pipeline: [
                                        {
                                            $match: {
                                                $expr: {
                                                    $and: [
                                                        { $eq: ["$_id", "$$textureId"] },
                                                        { $eq: ["$isDeleted", false] }
                                                    ]
                                                }
                                            }
                                        },
                                        {
                                            $project: {
                                                _id: 1,
                                                texture_image: 1,
                                                status: 1,
                                                isDeleted: 1
                                            }
                                        }
                                    ],
                                    as: "texture_data"
                                }
                            },
                            { $unwind: { path: "$texture_data", preserveNullAndEmptyArrays: true } },
                            {
                                $project: {
                                    _id: 1,
                                    color: 1,
                                    texture_data: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "background_data"
                    }
                },
                { $unwind: { path: "$background_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "envelope_stickers",
                        let: { cardEnvelopeId: mongoose.Types.ObjectId(cardEnvelopeId), userId: mongoose.Types.ObjectId(userId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ['$user_id', "$$userId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $lookup: {
                                    from: "stickers",
                                    let: { stickerId: "$sticker_id" },
                                    pipeline: [
                                        {
                                            $match: {
                                                $expr: {
                                                    $and: [
                                                        { $eq: ["$_id", "$$stickerId"] },
                                                        { $eq: ["$isDeleted", false] }
                                                    ]
                                                }
                                            }
                                        },
                                        {
                                            $project: {
                                                _id: 1,
                                                sticker_image: 1,
                                                status: 1,
                                                isDeleted: 1
                                            }
                                        }
                                    ],
                                    as: "sticker_data"
                                }
                            },
                            { $unwind: { path: "$sticker_data", preserveNullAndEmptyArrays: true } },
                            {
                                $project: {
                                    _id: 1,
                                    color: 1,
                                    sticker_data: 1,
                                    sticker_position: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "envelope_sticker_data"
                    }
                },
                {
                    $lookup: {
                        from: "card_envelope_events",
                        let: { cardEnvelopeId: "$card_envelope_data._id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: "card_envelope_event_data"
                    }
                },
                { $unwind: { path: "$card_envelope_event_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "card_envelope_questions",
                        let: { cardEnvelopeId: "$card_envelope_data._id", userId: mongoose.Types.ObjectId(userId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$user_id', "$$userId"] },
                                            { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    question: 1,
                                    options: 1,
                                    isEnabled: 1,
                                    added_by: 1,
                                    isDeleted: 1
                                }
                            },
                        ],
                        as: "card_question_data"
                    }
                },
                {
                    $lookup: {
                        from: "recipients",
                        let: { cardEnvelopeId: "$card_envelope_data._id", userId: mongoose.Types.ObjectId(userId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ['$added_by_user_id', "$$userId"] },
                                            { $eq: ["$isCoHost", false] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    name: 1,
                                    number: 1,
                                    email: 1,
                                    type: 1,
                                    message: 1,
                                    text: 1,
                                    text_color: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "recipient_data"
                    }
                },
                {
                    $lookup: {
                        from: "recipients",
                        let: { cardEnvelopeId: "$card_envelope_data._id", userId: mongoose.Types.ObjectId(userId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ['$added_by_user_id', "$$userId"] },
                                            { $eq: ["$isCoHost", true] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    name: 1,
                                    number: 1,
                                    email: 1,
                                    isCoHost: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "co_host_data"
                    }
                },
                // {
                //     $project: {
                //         card_envelope_data: 0
                //     }
                // }
            ]);

            return aggregate;
        } catch (e) {
            console.log("Err in repo -->", e);
            throw (e);
        }
    }



    getDetailsWithoutToken = async (templateId) => {
        try {
            let aggregate = await Template.aggregate([
                { $match: { "_id": templateId, "isDeleted": false } },
                {
                    $lookup: {
                        from: "categories",
                        let: { categoryId: "$category_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$categoryId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    title: 1,
                                    slug: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "category_data"
                    }
                },
                { $unwind: { path: "$category_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "envelopes",
                        let: { envelopeId: "$envelope_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$envelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    envelope_image: 1,
                                    envelope_color: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "envelope_data_admin"
                    }
                },
                { $unwind: { path: "$envelope_data_admin", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "textures",
                        let: { textureId: "$texture_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$textureId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    texture_image: 1,
                                    variant: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "texture_data_admin"
                    }
                },
                { $unwind: { path: "$texture_data_admin", preserveNullAndEmptyArrays: true } },
                // {
                //     $project: {
                //         card_envelope_data: 0
                //     }
                // }
            ]);

            return aggregate;
        } catch (e) {
            console.log("Err in repo -->", e);
            throw (e);
        }
    }


    getAllTrendingCards = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            if (_.has(req.body, 'type') && req.body.type.trim() !== '') {
                and_clauses.push({ "type": req.body.type.trim() });
            }

            if (_.has(req.body, 'sub_category') && req.body.sub_category.trim() !== '') {
                if (req.body.sub_category === "all") {
                    and_clauses.push({ "subcategory_id": { $ne: null } });
                } else {
                    and_clauses.push({ "subcategory_id": { $eq: mongoose.Types.ObjectId(req.body.sub_category) } });
                }
            }

            if (_.has(req.body, 'envelope_id') && req.body.envelope_id.trim() !== '') {
                and_clauses.push({
                    "envelope_id": { $eq: mongoose.Types.ObjectId(req.body.envelope_id) }
                });
            }

            if (_.has(req.body, 'brand_id') && req.body.brand_id.trim() !== '') {
                and_clauses.push({
                    "brand_id": { $eq: mongoose.Types.ObjectId(req.body.brand_id) }
                });
            }

            if (_.has(req.body, 'theme_id') && req.body.theme_id.trim() !== '') {
                and_clauses.push({
                    "theme_id": { $eq: mongoose.Types.ObjectId(req.body.theme_id) }
                });
            }

            if (_.has(req.body, 'show_only_id') && req.body.show_only_id.trim() !== '') {
                and_clauses.push({
                    "show_only_id": { $eq: mongoose.Types.ObjectId(req.body.show_only_id) }
                });
            }

            if (_.has(req.body, 'variant') && req.body.variant.trim() !== '') {
                and_clauses.push({
                    "variant": { $eq: req.body.variant.trim() }
                });
            }

            conditions['$and'] = and_clauses;

            let aggregate = Template.aggregate([
                { $match: { "isDeleted": false } },
                {
                    $lookup: {
                        from: "envelopes",
                        let: { envelopeId: "$envelope_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$envelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    envelope_image: 1,
                                    envelope_color: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "envelope_data"
                    }
                },
                { $unwind: { path: "$envelope_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "card_envelopes",
                        let: { templateId: "$_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$template_id', "$$templateId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: "card_envelope_data"
                    }
                },
                { $addFields: { used_count: { $size: "$card_envelope_data" } } },
                { $match: conditions },
                { $sort: { used_count: -1 } },
                {
                    $project: {
                        card_envelope_data: 0,
                        used_count: 0
                    }
                }
            ]);

            let options = { page: req.body.page, limit: req.body.perpage };

            let allTemplates = await Template.aggregatePaginate(aggregate, options);

            return allTemplates;
        } catch (e) {
            console.log("Err in repo -->", e);
            throw (e);
        }
    }


    getDetailsMultiple = async (userId, multipleCardEnvelopeId, templateId) => {
        try {
            let aggregate = await Template.aggregate([
                { $match: { "_id": templateId, "isDeleted": false } },
                {
                    $lookup: {
                        from: "categories",
                        let: { categoryId: "$category_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$categoryId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    title: 1,
                                    slug: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "category_data"
                    }
                },
                { $unwind: { path: "$category_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "envelopes",
                        let: { envelopeId: "$envelope_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$envelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    envelope_image: 1,
                                    envelope_color: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "envelope_data_admin"
                    }
                },
                { $unwind: { path: "$envelope_data_admin", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "textures",
                        let: { textureId: "$texture_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$textureId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    texture_image: 1,
                                    variant: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "texture_data_admin"
                    }
                },
                { $unwind: { path: "$texture_data_admin", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "upload_your_owns",
                        let: { templateId: "$_id", userId: mongoose.Types.ObjectId(userId), multipleCardEnvelopeId: mongoose.Types.ObjectId(multipleCardEnvelopeId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$template_id', "$$templateId"] },
                                            { $eq: ['$user_id', "$$userId"] },
                                            { $eq: ['$multiple_card_envelope_id', "$$multipleCardEnvelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    file: 1,
                                    upload_type: 1,
                                    file_style: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "upload_your_own_data"
                    }
                },
                { $unwind: { path: "$upload_your_own_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "multiple_card_envelopes",
                        let: { templateId: "$_id", userId: mongoose.Types.ObjectId(userId), multipleCardEnvelopeId: mongoose.Types.ObjectId(multipleCardEnvelopeId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$template_id', "$$templateId"] },
                                            { $eq: ['$host_id', "$$userId"] },
                                            { $eq: ['$_id', "$$multipleCardEnvelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: "card_envelope_data"
                    }
                },
                { $unwind: { path: "$card_envelope_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "envelopes",
                        let: { envelopeId: "$card_envelope_data.envelope_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$envelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    envelope_image: 1,
                                    envelope_color: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "envelope_data"
                    }
                },
                { $unwind: { path: "$envelope_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "seals",
                        let: { sealId: "$card_envelope_data.seal_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$sealId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    image: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "seal_data"
                    }
                },
                { $unwind: { path: "$seal_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "envelope_liners",
                        let: { linerId: "$card_envelope_data.envelope_liner_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$linerId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    liner_image: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "liner_data"
                    }
                },
                { $unwind: { path: "$liner_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "stamps",
                        let: { stampId: "$card_envelope_data.stamp_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$stampId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    stamp_image: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "stamp_data"
                    }
                },
                { $unwind: { path: "$stamp_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "multiple_card_backgrounds",
                        let: { multipleCardEnvelopeId: mongoose.Types.ObjectId(multipleCardEnvelopeId), userId: mongoose.Types.ObjectId(userId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$multiple_card_envelope_id', "$$multipleCardEnvelopeId"] },
                                            { $eq: ['$user_id', "$$userId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $lookup: {
                                    from: "textures",
                                    let: { textureId: "$texture_id" },
                                    pipeline: [
                                        {
                                            $match: {
                                                $expr: {
                                                    $and: [
                                                        { $eq: ["$_id", "$$textureId"] },
                                                        { $eq: ["$isDeleted", false] }
                                                    ]
                                                }
                                            }
                                        },
                                        {
                                            $project: {
                                                _id: 1,
                                                texture_image: 1,
                                                status: 1,
                                                isDeleted: 1
                                            }
                                        }
                                    ],
                                    as: "texture_data"
                                }
                            },
                            { $unwind: { path: "$texture_data", preserveNullAndEmptyArrays: true } },
                            {
                                $project: {
                                    _id: 1,
                                    color: 1,
                                    texture_data: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "background_data"
                    }
                },
                { $unwind: { path: "$background_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "multiple_envelope_stickers",
                        let: { multipleCardEnvelopeId: mongoose.Types.ObjectId(multipleCardEnvelopeId), userId: mongoose.Types.ObjectId(userId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$multiple_card_envelope_id', "$$multipleCardEnvelopeId"] },
                                            { $eq: ['$user_id', "$$userId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $lookup: {
                                    from: "stickers",
                                    let: { stickerId: "$sticker_id" },
                                    pipeline: [
                                        {
                                            $match: {
                                                $expr: {
                                                    $and: [
                                                        { $eq: ["$_id", "$$stickerId"] },
                                                        { $eq: ["$isDeleted", false] }
                                                    ]
                                                }
                                            }
                                        },
                                        {
                                            $project: {
                                                _id: 1,
                                                sticker_image: 1,
                                                status: 1,
                                                isDeleted: 1
                                            }
                                        }
                                    ],
                                    as: "sticker_data"
                                }
                            },
                            { $unwind: { path: "$sticker_data", preserveNullAndEmptyArrays: true } },
                            {
                                $project: {
                                    _id: 1,
                                    color: 1,
                                    sticker_data: 1,
                                    sticker_position: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "envelope_sticker_data"
                    }
                },
                {
                    $lookup: {
                        from: "card_envelope_events",
                        let: { cardEnvelopeId: "$card_envelope_data._id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: "card_envelope_event_data"
                    }
                },
                { $unwind: { path: "$card_envelope_event_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "card_envelope_questions",
                        let: { cardEnvelopeId: "$card_envelope_data._id", userId: mongoose.Types.ObjectId(userId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$user_id', "$$userId"] },
                                            { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    question: 1,
                                    options: 1,
                                    isEnabled: 1,
                                    added_by: 1,
                                    isDeleted: 1
                                }
                            },
                        ],
                        as: "card_question_data"
                    }
                },
                {
                    $lookup: {
                        from: "recipients",
                        let: { cardEnvelopeId: "$card_envelope_data._id", userId: mongoose.Types.ObjectId(userId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$multiple_card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ['$added_by_user_id', "$$userId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    name: 1,
                                    number: 1,
                                    email: 1,
                                    type: 1,
                                    message: 1,
                                    text: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "recipient_data"
                    }
                },
                {
                    $lookup: {
                        from: "card_editors",
                        let: { multipleCardEnvelopeId: "$card_envelope_data._id", userId: mongoose.Types.ObjectId(userId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$multiple_card_envelope_id', "$$multipleCardEnvelopeId"] },
                                            { $eq: ['$editor_id', "$$userId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: "own_editor_data"
                    }
                },
                { $unwind: { path: "$own_editor_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "card_editors",
                        let: { multipleCardEnvelopeId: "$card_envelope_data._id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$multiple_card_envelope_id', "$$multipleCardEnvelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $lookup: {
                                    from: "users",
                                    let: { editorId: "$editor_id" },
                                    pipeline: [
                                        {
                                            $match: {
                                                $expr: {
                                                    $and: [
                                                        { $eq: ["$_id", "$$editorId"] },
                                                        { $eq: ["$isDeleted", false] }
                                                    ]
                                                }
                                            }
                                        },
                                        {
                                            $project: {
                                                _id: 1,
                                                fullName: 1,
                                                email: 1,
                                                status: 1,
                                                isDeleted: 1
                                            }
                                        }
                                    ],
                                    as: "editor_data"
                                }
                            },
                            { $unwind: { path: "$editor_data", preserveNullAndEmptyArrays: true } },
                            {
                                $project: {
                                    card_envelope_id: "$multiple_card_envelope_id",
                                    editor_id: "$editor_data._id",
                                    editor: "$editor_data.fullName",
                                    editor_email: "$editor_data.email",
                                    message: "$message",
                                    image: "$image",
                                    sticker_img: "$sticker_img",
                                    text_color: "$text_color",
                                    signature: "$signature",
                                    message_style: "$message_style",
                                    isDeleted: "$isDeleted"
                                }
                            }
                        ],
                        as: "all_editor_data"
                    }
                },
                // { $unwind: { path: "$all_editor_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "card_bookings",
                        let: { userId: mongoose.Types.ObjectId(userId), multipleCardEnvelopeId: mongoose.Types.ObjectId(multipleCardEnvelopeId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$user_id', "$$userId"] },
                                            { $eq: ['$multiple_card_envelope_id', "$$multipleCardEnvelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    sender_name: "$sender_name",
                                    card_sending_date: "$card_sending_date",
                                    isDeleted: "$isDeleted"
                                }
                            }
                        ],
                        as: "booking_data"
                    }
                },
                { $unwind: { path: "$booking_data", preserveNullAndEmptyArrays: true } },
                // {
                //     $project: {
                //         card_envelope_data: 0
                //     }
                // }
            ]);

            return aggregate;
        } catch (e) {
            console.log("Err in repo -->", e);
            throw (e);
        }
    }


    getDetailsMultipleHost = async (hostId, multipleCardEnvelopeId, templateId) => {
        try {
            let aggregate = await Template.aggregate([
                { $match: { "_id": templateId, "isDeleted": false } },
                {
                    $lookup: {
                        from: "categories",
                        let: { categoryId: "$category_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$categoryId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    title: 1,
                                    slug: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "category_data"
                    }
                },
                { $unwind: { path: "$category_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "envelopes",
                        let: { envelopeId: "$envelope_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$envelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    envelope_image: 1,
                                    envelope_color: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "envelope_data_admin"
                    }
                },
                { $unwind: { path: "$envelope_data_admin", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "textures",
                        let: { textureId: "$texture_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$textureId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    texture_image: 1,
                                    variant: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "texture_data_admin"
                    }
                },
                { $unwind: { path: "$texture_data_admin", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "upload_your_owns",
                        let: { templateId: "$_id", hostId: mongoose.Types.ObjectId(hostId), multipleCardEnvelopeId: mongoose.Types.ObjectId(multipleCardEnvelopeId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$template_id', "$$templateId"] },
                                            { $eq: ['$user_id', "$$hostId"] },
                                            { $eq: ['$multiple_card_envelope_id', "$$multipleCardEnvelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    file: 1,
                                    upload_type: 1,
                                    file_style: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "upload_your_own_data"
                    }
                },
                { $unwind: { path: "$upload_your_own_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "multiple_card_envelopes",
                        let: { templateId: "$_id", hostId: mongoose.Types.ObjectId(hostId), multipleCardEnvelopeId: mongoose.Types.ObjectId(multipleCardEnvelopeId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$template_id', "$$templateId"] },
                                            { $eq: ['$host_id', "$$hostId"] },
                                            { $eq: ['$_id', "$$multipleCardEnvelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: "card_envelope_data"
                    }
                },
                { $unwind: { path: "$card_envelope_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "envelopes",
                        let: { envelopeId: "$card_envelope_data.envelope_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$envelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    envelope_image: 1,
                                    envelope_color: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "envelope_data"
                    }
                },
                { $unwind: { path: "$envelope_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "seals",
                        let: { sealId: "$card_envelope_data.seal_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$sealId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    image: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "seal_data"
                    }
                },
                { $unwind: { path: "$seal_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "envelope_liners",
                        let: { linerId: "$card_envelope_data.envelope_liner_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$linerId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    liner_image: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "liner_data"
                    }
                },
                { $unwind: { path: "$liner_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "stamps",
                        let: { stampId: "$card_envelope_data.stamp_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$stampId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    stamp_image: 1,
                                    status: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "stamp_data"
                    }
                },
                { $unwind: { path: "$stamp_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "multiple_card_backgrounds",
                        let: { multipleCardEnvelopeId: mongoose.Types.ObjectId(multipleCardEnvelopeId), hostId: mongoose.Types.ObjectId(hostId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$multiple_card_envelope_id', "$$multipleCardEnvelopeId"] },
                                            { $eq: ['$user_id', "$$hostId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $lookup: {
                                    from: "textures",
                                    let: { textureId: "$texture_id" },
                                    pipeline: [
                                        {
                                            $match: {
                                                $expr: {
                                                    $and: [
                                                        { $eq: ["$_id", "$$textureId"] },
                                                        { $eq: ["$isDeleted", false] }
                                                    ]
                                                }
                                            }
                                        },
                                        {
                                            $project: {
                                                _id: 1,
                                                texture_image: 1,
                                                status: 1,
                                                isDeleted: 1
                                            }
                                        }
                                    ],
                                    as: "texture_data"
                                }
                            },
                            { $unwind: { path: "$texture_data", preserveNullAndEmptyArrays: true } },
                            {
                                $project: {
                                    _id: 1,
                                    color: 1,
                                    texture_data: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "background_data"
                    }
                },
                { $unwind: { path: "$background_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "multiple_envelope_stickers",
                        let: { multipleCardEnvelopeId: mongoose.Types.ObjectId(multipleCardEnvelopeId), hostId: mongoose.Types.ObjectId(hostId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$multiple_card_envelope_id', "$$multipleCardEnvelopeId"] },
                                            { $eq: ['$user_id', "$$hostId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $lookup: {
                                    from: "stickers",
                                    let: { stickerId: "$sticker_id" },
                                    pipeline: [
                                        {
                                            $match: {
                                                $expr: {
                                                    $and: [
                                                        { $eq: ["$_id", "$$stickerId"] },
                                                        { $eq: ["$isDeleted", false] }
                                                    ]
                                                }
                                            }
                                        },
                                        {
                                            $project: {
                                                _id: 1,
                                                sticker_image: 1,
                                                status: 1,
                                                isDeleted: 1
                                            }
                                        }
                                    ],
                                    as: "sticker_data"
                                }
                            },
                            { $unwind: { path: "$sticker_data", preserveNullAndEmptyArrays: true } },
                            {
                                $project: {
                                    _id: 1,
                                    color: 1,
                                    sticker_data: 1,
                                    sticker_position: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "envelope_sticker_data"
                    }
                },
                {
                    $lookup: {
                        from: "recipients",
                        let: { cardEnvelopeId: "$card_envelope_data._id", hostId: mongoose.Types.ObjectId(hostId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$multiple_card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ['$added_by_user_id', "$$hostId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    name: 1,
                                    number: 1,
                                    email: 1,
                                    type: 1,
                                    message: 1,
                                    text: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "recipient_data"
                    }
                },
                {
                    $lookup: {
                        from: "card_editors",
                        let: { multipleCardEnvelopeId: "$card_envelope_data._id", hostId: mongoose.Types.ObjectId(hostId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$multiple_card_envelope_id', "$$multipleCardEnvelopeId"] },
                                            { $eq: ['$editor_id', "$$hostId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: "host_editor_data"
                    }
                },
                { $unwind: { path: "$host_editor_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "card_editors",
                        let: { multipleCardEnvelopeId: "$card_envelope_data._id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$multiple_card_envelope_id', "$$multipleCardEnvelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $lookup: {
                                    from: "users",
                                    let: { editorId: "$editor_id" },
                                    pipeline: [
                                        {
                                            $match: {
                                                $expr: {
                                                    $and: [
                                                        { $eq: ["$_id", "$$editorId"] },
                                                        { $eq: ["$isDeleted", false] }
                                                    ]
                                                }
                                            }
                                        },
                                        {
                                            $project: {
                                                _id: 1,
                                                fullName: 1,
                                                email: 1,
                                                status: 1,
                                                isDeleted: 1
                                            }
                                        }
                                    ],
                                    as: "editor_data"
                                }
                            },
                            { $unwind: { path: "$editor_data", preserveNullAndEmptyArrays: true } },
                            {
                                $project: {
                                    card_envelope_id: "$multiple_card_envelope_id",
                                    editor_id: "$editor_data._id",
                                    editor: "$editor_data.fullName",
                                    editor_email: "$editor_data.email",
                                    message: "$message",
                                    image: "$image",
                                    sticker_img: "$sticker_img",
                                    text_color: "$text_color",
                                    signature: "$signature",
                                    message_style: "$message_style",
                                    isDeleted: "$isDeleted"
                                }
                            }
                        ],
                        as: "all_editor_data"
                    }
                },
                // { $unwind: { path: "$all_editor_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "card_bookings",
                        let: { hostId: mongoose.Types.ObjectId(hostId), multipleCardEnvelopeId: mongoose.Types.ObjectId(multipleCardEnvelopeId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$user_id', "$$hostId"] },
                                            { $eq: ['$multiple_card_envelope_id', "$$multipleCardEnvelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    sender_name: "$sender_name",
                                    card_sending_date: "$card_sending_date",
                                    isDeleted: "$isDeleted"
                                }
                            }
                        ],
                        as: "booking_data"
                    }
                },
                { $unwind: { path: "$booking_data", preserveNullAndEmptyArrays: true } },
                // {
                //     $project: {
                //         card_envelope_data: 0
                //     }
                // }
            ]);

            return aggregate;
        } catch (e) {
            console.log("Err in repo -->", e);
            throw (e);
        }
    }
}

module.exports = new TemplateRepository();