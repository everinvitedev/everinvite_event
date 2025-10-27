const mongoose = require('mongoose');
const envelopeLinerModel = require('liners/models/liners.model');

const linerRepository = {

    getAll: async (req) => {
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
            
            if (req.body.columns && req.body.columns.length) {
                let statusFilter = _.findWhere(req.body.columns, { data: 'added_by_user' });
                if (statusFilter && statusFilter.search && statusFilter.search.value) {
                    and_clauses.push({
                        "added_by_user_id": mongoose.Types.ObjectId(statusFilter.search.value)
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

            let aggregate = envelopeLinerModel.aggregate([
                {
                    $lookup: {
                        from: "users",
                        let: { userId: "$added_by_user_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$userId"] },
                                            { $eq: ["$isDeleted", false] },
                                        ]
                                    }
                                }
                            },
                        ],
                        as: "user_data"
                    },
                },
                { $unwind: { path: "$user_data", preserveNullAndEmptyArrays: false } },
                {
                    $project: {
                        added_by_user_id: "$user_data._id",
                        added_by_user: { $concat: ['$user_data.first_name', ' ', '$user_data.last_name'] },
                        liner_image: "$liner_image",
                        variant: "$variant",
                        status: "$status",
                        isDeleted: "$isDeleted"
                    }
                },
                { $match: conditions },
                sortOperator
            ]);

            let options = { page: req.body.page, limit: req.body.length };

            let allBrands = await envelopeLinerModel.aggregatePaginate(aggregate, options);

            return allBrands;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    },

    getById: async (id) => {
        try {
            let cms = await envelopeLinerModel.findById(id).lean().exec();
            if (!cms) {
                return null;
            }
            return cms;
        } catch (e) {
            throw e;
        }
    },

    getByField: async (params) => {
        try {
            let cms = await envelopeLinerModel.findOne(params).exec();
            if (!cms) {
                return null;
            }
            return cms;
        } catch (e) {
            throw e;
        }
    },

    getCount: async (params) => {
        try {
            let recordCount = await envelopeLinerModel.countDocuments(params);
            if (!recordCount) {
                return 0;
            }
            return recordCount;
        } catch (e) {
            throw e;
        }
    },

    getDistinctDocument: async (field, params) => {
        try {
            let datas = await envelopeLinerModel.distinct(field, params);
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            throw e;
        }
    },

    getAllByField: async (params) => {
        try {
            let cms = await envelopeLinerModel.find(params).exec();
            if (!cms) {
                return null;
            }
            return cms;
        } catch (e) {
            throw e;
        }
    },

    save: async (data) => {
        try {
            let datas = await envelopeLinerModel.create(data);
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            throw e;
        }
    },

    delete: async (id) => {
        try {
            let cms = await envelopeLinerModel.findById(id);
            if (cms) {
                let cmsDelete = await envelopeLinerModel.deleteOne({ _id: id }).exec();
                if (!cmsDelete) {
                    return null;
                }
                return cmsDelete;
            }
        } catch (e) {
            throw e;
        }
    },

    deleteByField: async (field, fieldValue) => {
        //todo: Implement delete by field
    },


    updateById: async (data, id) => {
        try {
            let cms = await envelopeLinerModel.findByIdAndUpdate(id, data, { new: true });
            if (!cms) {
                return null;
            }
            return cms;
        } catch (e) {
            throw e;
        }
    },

    updateByField: async (field, fieldValue, data) => {
        //todo: update by field
    },
};

module.exports = linerRepository;