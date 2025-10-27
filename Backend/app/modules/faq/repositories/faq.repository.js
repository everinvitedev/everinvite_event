const mongoose = require('mongoose');
const faqModel = require('faq/models/faq.model');
const perPage = config.other.pageLimit;

const faqRepository = {

    getAll: async (req) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "isDeleted": false });

            if (_.isObject(req.body.search) && _.has(req.body.search, 'value')) {
                and_clauses.push({
                    $or: [
                        { 'question': { $regex: req.body.search.value.trim(), $options: 'i' } },
                    ]
                });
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

            let aggregate = faqModel.aggregate([
                { $match: conditions },
                // {
                //     $lookup:{
                //         from:"faq_categories",
                //         let : {id:"$faq_category_id"},
                //         pipeline:[
                //             {
                //                 $match:{
                //                     $expr:
                //                 }
                //             }
                //         ]
                //     }
                // },
                sortOperator
            ]);
            let options = { page: req.body.page, limit: req.body.length };
            let allCms = await faqModel.aggregatePaginate(aggregate, options);

            return allCms;
        } catch (e) {
            throw (e);
        }
    },

    getById: async (id) => {
        try {
            let datas = await faqModel.findById(id).lean().exec();
            if (!datas) {
                return null;
            }
            return datas;

        } catch (e) {
            throw e;
        }
    },

    getByField: async (params) => {
        try {
            let datas = await faqModel.findOne(params).lean().exec();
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
            let datas = await faqModel.find(params).exec();
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            throw e;
        }
    },

    save: async (data) => {
        try {
            let datas = await faqModel.create(data);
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
            let datas = await faqModel.findById(id);
            if (datas) {
                let deleted = await faqModel.deleteOne({ _id: id }).exec();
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
            let datas = await faqModel.findByIdAndUpdate(id, data, { new: true });
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            throw e;
        }
    },

    getDocumentCount: async (params) => {
        try {
            let count = await faqModel.countDocuments(params);
            if (!count) {
                return null;
            }
            return count;
        } catch (e) {
            return e;
        }
    },

    // getProgramfaqList:async(params) => {
    //     try {
    //         let getRecords = await faqModel.aggregate([
    //             {
    //                 $match:params
    //             },
    //             {
    //                 $lookup:{
    //                     from:"programs",
    //                     localField:"",
    //                     foreignField:"",
    //                     as:"faq_data"
    //                 }
    //             }
    //         ]);
    //         if(!getRecords) {
    //             return null;
    //         }
    //         return getRecords;
    //     } catch (e) {
    //         throw e;
    //     }
    // },



    getAllFaq: async (req) => {
        try {

            var conditions = {};
            var and_clauses = [];

            and_clauses.push({ "isDeleted": false, "status": "Active" });

            conditions['$and'] = and_clauses;

            let getRecords = await faqModel.aggregate([
                { $match: conditions }
            ]);
            if (!getRecords) {
                return null;
            }
            return getRecords;
        } catch (e) {
            return e;
        }
    },


};

module.exports = faqRepository;