const mongoose = require('mongoose');
const ContactUsCms = require('../models/contactUsCms.model');
const perPage = config.other.pageLimit;

const contactUsCms = {
    getAll: async (req) => {

        try {
            var conditions = {};
            var and_clauses = [];
            and_clauses.push({
                "isDeleted": false,
            });
            if (_.isObject(req.body.search) && _.has(req.body.search, 'value')) {
                and_clauses.push({
                    $or: [
                        {'fullName': { $regex: req.body.search.value.trim(), $options: 'i'} },         
                        {'email': { $regex: req.body.search.value.trim(), $options: 'i'} },                                                              
                        {'phone': { $regex: req.body.search.value.trim(), $options: 'i'} },                                                              
                        {'message': { $regex: req.body.search.value.trim(), $options: 'i'} },  
                        {'dateString': { $regex: req.body.search.value.trim(), $options: 'i'} },                                                              
                    ]
                });

            }

            if (req.body.columns && req.body.columns.length) {

                let statusFilter = _.findWhere(req.body.columns, { data: 'replyStatus' });

                if (statusFilter && statusFilter.search && statusFilter.search.value) {

                    and_clauses.push({
                        "replyStatus": statusFilter.search.value
                    });
                }
            }

            // if (_.isObject(req.body.query) && _.has(req.body.query, "Status")) {

            //     req.body.query.Status === "Active"
            //       ? and_clauses.push({
            //         isActive: true,
            //       })
            //       : and_clauses.push({
            //         isActive: false,
            //       });

            //     // and_clauses.push({"isActive": req.body.query.Status});
            //   }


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
                sortOperator["$sort"]['createdAt'] = 1;
            }

            var aggregate = ContactUsCms.aggregate([
          
                {
                    $addFields: {
                        dateOfContact: '$createdAt',
                        dateString: {
                            $dateToString: {
                                date: '$createdAt',
                                format: "%m-%d-%Y",
                            }
                        },
                        replyStatus: {
                            $switch: {
                                branches: [
                                    {
                                        case: {
                                            $and: [{ $eq: ["$seen", false] }, { $eq: ["$reply", ""] }],
                                        },
                                        then: "New",
                                    },
                                    {
                                        case: {
                                            $and: [{ $eq: ["$seen", true] }, { $eq: ["$reply", ""] }],
                                        },
                                        then: "Seen But Not Replied",
                                    },
                                    {
                                        case: { $and: [{ $eq: ["$seen", true] }, { $ne: ["$reply", ""] }] },
                                        then: "Seen & Replied",
                                    },
                                ],
                                default: "New", 
                            },
                        },
                    },
                },
                {
                    $match: conditions
                },
                sortOperator
            ]);
            var options = {
                page: req.body.page,
                limit: req.body.length
            };
            let allRecord = await ContactUsCms.aggregatePaginate(aggregate, options);

            return allRecord;
        } catch (e) {

            throw (e);
        }
    },


    getById: async (id) => {
        try {
            let record = await ContactUsCms.findById(id).lean().exec();
            if (!record) {
                return null;
            }
            return record;

        } catch (e) {
            return e;
        }
    },

    getByField: async (params) => {
        try {
            let record = await ContactUsCms.findOne(params).exec();
            if (!record) {
                return null;
            }
            return record;

        } catch (e) {
            return e;
        }
    },

    getAllByField: async (params) => {
        try {
            let record = await ContactUsCms.find(params).sort({
                'title': 1
            }).exec();
            if (!record) {
                return null;
            }
            return record;

        } catch (e) {
            return e;
        }
    },



    save: async (data) => {
        try {
            let save = await ContactUsCms.create(data);
            if (!save) {
                return null;
            }
            return save;
        } catch (e) {
            return e;
        }
    },

    getDocumentCount: async (params) => {
        try {
            let recordCount = await ContactUsCms.countDocuments(params);
            if (!recordCount) {
                return null;
            }
            return recordCount;
        } catch (e) {
            return e;
        }
    },

    delete: async (id) => {
        try {
            let record = await ContactUsCms.findById(id);
            if (record) {
                let recordDelete = await ContactUsCms.findByIdAndUpdate(id, {
                    isDeleted: true
                }, {
                    new: true
                });
                if (!recordDelete) {
                    return null;
                }
                return recordDelete;
            }
        } catch (e) {
            throw e;
        }
    },

    updateById: async (data, id) => {
        try {
            let record = await ContactUsCms.findByIdAndUpdate(id, data, {
                new: true
            });
            if (!record) {
                return null;
            }
            return record;
        } catch (e) {
            return e;
        }
    },

    updateByField: async (field, fieldValue, data) => {
        //todo: update by field
    },

    updateMany: async (params, data) => {
        try {
            let updatedData = await ContactUsCms.updateMany(params, { $set: data });
            if (!updatedData) {
                return null;
            }
            return updatedData;
        } catch (err) {
            return err;
        }
    },
    getAllData: async () => {
        let allData = ContactUsCms.aggregate([
            {
                $match: {
                    'isDeleted': false,
                    'status': 'Active'
                }
            }
        ]);
        if (!allData) {
            return null;
        }
        return allData
    },

    getByParamsCustom: async (param) => {
        try {
            let result = await ContactUsCms.aggregate([
                { $match: param },
                {
                    $project: {
                        createdAt: 0,
                        updatedAt: 0
                    }
                }
            ])
            if (!result) {
                return null;
            }
            return result;
        } catch (err) {
            throw err;
        }
    },

    getStats: async () => {
        try {
            let count = await ContactUsCms.find({ "isDeleted": false }).count();
            let activecount = await ContactUsCms.find({ "isDeleted": false, "status": "Active" }).count();
            let inactivecount = await ContactUsCms.find({ "isDeleted": false, "status": "Inactive" }).count();

            return {
                count,
                activecount,
                inactivecount
            };
        } catch (e) {
            return e;
        }
    },

}

module.exports = contactUsCms;