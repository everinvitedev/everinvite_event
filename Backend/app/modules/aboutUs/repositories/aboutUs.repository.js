const mongoose = require('mongoose');
const AboutUsModel = require('../models/aboutUs.model');
const perPage = config.other.pageLimit;

const aboutUsRepository = {

    getAll: async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "isDeleted": false });

            if (_.isObject(req.body.search) && _.has(req.body.search, 'value')) {
                and_clauses.push({
                    $or: [
                        { 'title': { $regex: req.body.search.value.trim(), $options: 'i' } },
                        { 'slug': { $regex: req.body.search.value.trim(), $options: 'i' } }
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

            let aggregate = AboutUsModel.aggregate([
                { $match: conditions },
                sortOperator
            ]);
            let options = { page: req.body.page, limit: req.body.length };
            let allCms = await AboutUsModel.aggregatePaginate(aggregate, options);

            return allCms;
        } catch (e) {
            throw (e);
        }
    },

    getById: async (id) => {
        try {
            let datas = await AboutUsModel.findById(id).lean().exec();
            if (!datas) {
                return null;
            }
            return datas;

        } catch (e) {
            return e;
        }
    },

    getByField: async (params) => {
        try {
            let datas = await AboutUsModel.findOne(params).exec();
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            return e;
        }
    },

    getDistinctDocument: async (field, params) => {
        try {
            let datas = await AboutUsModel.distinct(field, params);
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            return e;
        }
    },
    getAllData: async () => {
        try {
            const aboutUsDetails = await AboutUs.findOne({ isDeleted: false, status: "Active" });

            if (!aboutUsDetails) return null;

            // Create features array from sections 3 to 6
            const features = [
                {
                    title: aboutUsDetails.section_3_title,
                    description: aboutUsDetails.section_3_description,
                    image: aboutUsDetails.section_3_image
                },
                {
                    title: aboutUsDetails.section_4_title,
                    description: aboutUsDetails.section_4_description,
                    image: aboutUsDetails.section_4_image
                },
                {
                    title: aboutUsDetails.section_5_title,
                    description: aboutUsDetails.section_5_description,
                    image: aboutUsDetails.section_5_image
                },
                {
                    title: aboutUsDetails.section_6_title,
                    description: aboutUsDetails.section_6_description,
                    image: aboutUsDetails.section_6_image
                }
            ];

            // Return modified object with features included
            return {
                ...aboutUsDetails.toObject(), // Convert Mongoose document to plain object
                features: features
            };
        } catch (error) {
            throw new Error('Error fetching About Us details: ' + error.message);
        }
    },

    getAllByField: async (params) => {
        try {
            let datas = await AboutUsModel.find(params).exec();
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            return e;
        }
    },

    getCmsCount: async (params) => {
        try {
            let count = await AboutUsModel.countDocuments(params);
            if (!count) {
                return null;
            }
            return count;
        } catch (e) {
            return e;
        }

    },

    save: async (data) => {
        try {
            let datas = await AboutUsModel.create(data);
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            return e;
        }
    },

    delete: async (id) => {
        try {
            let datas = await AboutUsModel.findById(id);
            if (datas) {
                let deleted = await AboutUsModel.deleteOne({ _id: id }).exec();
                if (!deleted) {
                    return null;
                }
                return deleted;
            }
        } catch (e) {
            throw e;
        }
    },

    updateById: async (data, id) => {
        try {
            let datas = await AboutUsModel.findByIdAndUpdate(id, data, { new: true });
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            return e;
        }
    }

};

module.exports = aboutUsRepository;