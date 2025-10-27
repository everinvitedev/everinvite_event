const mongoose = require('mongoose');
const UserContact = require('../models/user_contact.model');
const baseRepo = require('../../../config/baseRepository');

class UserContactRepository extends baseRepo {
    constructor() {
        super(UserContact);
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

            let aggregate = UserContact.aggregate([
                { $match: conditions },
                sortOperator
            ]);

            let options = { page: req.body.page, limit: req.body.length };

            let allUsers = await UserContact.aggregatePaginate(aggregate, options);

            return allUsers;
        } catch (e) {
            // console.log(e);
            throw (e);
        }
    }

    getAllUserContactList = async (req, res) => {
        try {
            let conditions = {};
            let and_clauses = [];

            and_clauses.push({ "user_id": mongoose.Types.ObjectId(req.user._id), "isDeleted": false });

            if (req.query.search && typeof req.query.search === 'string' && req.query.search.trim() !== '') {
                const searchValue = req.query.search.trim();
                and_clauses.push({
                    $or: [
                        { 'fullName': { $regex: searchValue, $options: 'i' } },
                        { 'email': { $regex: searchValue, $options: 'i' } },
                        { 'phone': { $regex: searchValue, $options: 'i' } }
                    ]
                });
            }
            conditions['$and'] = and_clauses;

            let aggregate = UserContact.aggregate([
                { $match: conditions },
                // {
                //     $lookup: {
                //         "from": "group_contacts",
                //         "let": { contactId: "$_id" },
                //         "pipeline": [
                //             {
                //                 $match: {
                //                     $expr: {
                //                         $and: [
                //                             { $eq: ["$contact", "$$contactId"] },
                //                             { $eq: ["$isDeleted", false] },
                //                             { $eq: ["$status", "Active"] },
                //                         ]
                //                     }
                //                 }
                //             },
                //         ],

                //         'as': "group_contacts"
                //     }
                // },
                // {
                //     $unwind: {
                //         path: "$group_contacts",
                //         preserveNullAndEmptyArrays: true
                //     }
                // },
                {
                    $project: {
                        "_id": 1,
                        "user_id": 1,
                        "first_name": 1,
                        "last_name": 1,
                        "fullName": 1,
                        "slug": 1,
                        "phone": 1,
                        "email": 1,
                        "status": 1,
                        "isDeleted": 1,
                        "createdAt": 1,
                        "updatedAt": 1,
                        // group_contacts:1
                    }
                },
                { $sort: { 'createdAt': -1 } }
            ]);

            let options = { page: req.query.page, limit: req.query.perpage };

            let allCategories = await UserContact.aggregatePaginate(aggregate, options);

            return allCategories;
        } catch (e) {
            throw (e);
        }
    }

    saveMany = async (data, userId) => {
        try {
            const emails = data.map(item => item.email);

            const existingContacts = await UserContact.find({
                $or: [
                    {
                        $and: [
                            { email: { $in: emails } },
                            { user_id: userId }
                        ]
                    }
                ]
            });

            const existingEmails = existingContacts.map(contact => contact.email);

            const filteredData = data.filter(item =>
                !existingEmails.includes(item.email)
            );

            if (filteredData.length > 0) {
                let savedContacts = await UserContact.insertMany(filteredData);
                return savedContacts;
            } else {
                return null;
            }
        } catch (e) {
            throw e;
        }
    }


    // saveMany = async (data) => {
    //     try {
    //         const emails = data.map(item => item.email);
    //         const existingContacts = await UserContact.find({
    //             $or: [
    //                 { email: { $in: emails } }
    //             ]
    //         });

    //         const existingEmails = existingContacts.map(contact => contact.email);

    //         const filteredData = data.filter(item =>
    //             !existingEmails.includes(item.email)
    //         );

    //         if (filteredData.length > 0) {
    //             let savedContacts = await UserContact.insertMany(filteredData);
    //             return savedContacts;
    //         } else {
    //             return [];
    //         }
    //     } catch (e) {
    //         throw e;
    //     }
    // }



    updateById = async (data, id) => {
        try {
            let cms = await UserContact.findByIdAndUpdate(id, data, { new: true });
            if (!cms) {
                return null;
            }
            return cms;
        } catch (e) {
            throw e;
        }
    }
}

module.exports = new UserContactRepository();