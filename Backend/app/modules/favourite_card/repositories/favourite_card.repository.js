const mongoose = require('mongoose');
const Favourite = require('../models/favourite_card.model');
const baseRepo = require('../../../config/baseRepository');

class FavouriteCardRepository extends baseRepo {
    constructor() {
        super(Favourite);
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

            let aggregate = Favourite.aggregate([
                { $match: conditions },
                sortOperator
            ]);

            let options = { page: req.body.page, limit: req.body.perpage };

            let allTemplates = await Favourite.aggregatePaginate(aggregate, options);

            return allTemplates;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }
    getAllFavouriteCard = async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({
                "isDeleted": false,
                "isFavourite": true,
                user_id: mongoose.Types.ObjectId(req.user._id)
            });

            conditions['$and'] = and_clauses;


            let aggregate = Favourite.aggregate([
                { $match: conditions },
                {
                    $lookup: {
                        "from": "template_managements",
                        let: { templateId: "$template_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ["$_id", "$$templateId"] },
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
                    $unwind: {
                        path: "$template",
                        preserveNullAndEmptyArrays: false
                    }
                },
                {
                    $sort: {
                        "createdAt": -1
                    }
                }
            ]);
            let options = { page: req.query.page, limit: req.query.perpage };

            let allFavouriteTemplates = await Favourite.aggregatePaginate(aggregate, options);

            return allFavouriteTemplates;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }
}

module.exports = new FavouriteCardRepository();