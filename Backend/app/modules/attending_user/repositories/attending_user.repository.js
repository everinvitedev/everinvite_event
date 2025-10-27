const mongoose = require('mongoose');
const attendingUserModel = require('attending_user/models/attending_user.model');
const recipientModel = require('recipient/models/recipient.model');
const perPage = config.other.pageLimit;


const attendingUserRepository = {

    getById: async (id) => {
        try {
            let cms = await attendingUserModel.findById(id).lean().exec();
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
            let cms = await attendingUserModel.findOne(params).exec();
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
            let recordCount = await attendingUserModel.countDocuments(params);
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
            let datas = await attendingUserModel.distinct(field, params);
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
            let cms = await attendingUserModel.find(params).exec();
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
            let datas = await attendingUserModel.create(data);
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            throw e;
        }
    },

    saveMany: async (data) => {
        try {
            let datas = await attendingUserModel.insertMany(data);
            if (!datas || datas.length === 0) {
                return null;
            }
            return datas;
        } catch (e) {
            throw e;
        }
    },


    delete: async (id) => {
        try {
            let cms = await attendingUserModel.findById(id);
            if (cms) {
                let cmsDelete = await attendingUserModel.deleteOne({ _id: id }).exec();
                if (!cmsDelete) {
                    return null;
                }
                return cmsDelete;
            }
        } catch (e) {
            throw e;
        }
    },

    deleteMany: async (ids) => {
        try {
            let cmsDelete = await attendingUserModel.deleteMany({ _id: { $in: ids } }).exec();
            if (!cmsDelete || cmsDelete.deletedCount === 0) {
                return null;
            }
            return cmsDelete;
        } catch (e) {
            throw e;
        }
    },

    deleteByField: async (field, fieldValue) => {
        //todo: Implement delete by field
    },


    updateById: async (data, id) => {
        try {
            let cms = await attendingUserModel.findByIdAndUpdate(id, data, { new: true });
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


    getEventAttendingUsers: async (req, userId, respondedUserIds, cardEnvelopeId) => {
        try {
            let conditions = {};
            let and_clauses = [];

            if (_.has(req.query, 'type') && req.query.type === "Attend") {
                and_clauses.push({ "event_data._id": mongoose.Types.ObjectId(req.query.card_envelope_event_id), "status": "Attend", "isRemovedFromEvent": false, "isDeleted": false });
            } else if (_.has(req.query, 'type') && req.query.type === "Not Attend") {
                and_clauses.push({ "event_data._id": mongoose.Types.ObjectId(req.query.card_envelope_event_id), "status": "Not Attend", "isRemovedFromEvent": false, "isDeleted": false });
            } else if (_.has(req.query, 'type') && req.query.type === "Guest Comments") {
                let aggregate = attendingUserModel.aggregate([
                    { $match: { "card_envelope_event_id": mongoose.Types.ObjectId(req.query.card_envelope_event_id), "user_comment": { $ne: "" }, "isRemovedFromEvent": false, "isDeleted": false } },
                    {
                        $lookup: {
                            from: "users",
                            let: { userId: "$user_id" },
                            pipeline: [
                                {
                                    $match: {
                                        $expr: {
                                            $and: [
                                                { $eq: ['$_id', "$$userId"] },
                                                { $eq: ["$isDeleted", false] }
                                            ]
                                        }
                                    }
                                },
                                {
                                    $project: {
                                        name: "$fullName",
                                        email: "$email",
                                        phone: "$phone"
                                    }
                                }
                            ],
                            as: "user_data"
                        }
                    },
                    { $unwind: { path: "$user_data", preserveNullAndEmptyArrays: true } },
                    {
                        $project: {
                            user_id: "$user_id",
                            user: "$user_data.name",
                            card_envelope_event_id: "$card_envelope_event_id",
                            user_comment: "$user_comment",
                            isDeleted: "$isDeleted"
                        }
                    }
                ]);

                let options = { 'page': req.query.page_no, 'limit': req.query.page_limit };

                let events = await attendingUserModel.aggregatePaginate(aggregate, options);

                return events;
            } else {
                let aggregate = recipientModel.aggregate([
                    { $match: { "card_envelope_id": mongoose.Types.ObjectId(cardEnvelopeId), "isRemovedFromEvent": false, "isDeleted": false } },
                    {
                        $lookup: {
                            from: "users",
                            let: { cardEnvelopeId: mongoose.Types.ObjectId(cardEnvelopeId), userEmail: "$email" },
                            pipeline: [
                                {
                                    $match: {
                                        $expr: {
                                            $and: [
                                                // { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                                                { $eq: ['$email', "$$userEmail"] },
                                                { $eq: ["$isDeleted", false] }
                                            ]
                                        }
                                    }
                                },
                                {
                                    $project: {
                                        name: "$fullName",
                                        email: "$email",
                                        phone: "$phone"
                                    }
                                }
                            ],
                            as: "user_data"
                        }
                    },
                    { $unwind: { path: "$user_data", preserveNullAndEmptyArrays: true } },
                    { $match: { "user_data._id": { $nin: respondedUserIds } } },
                    {
                        $project: {
                            user_id: "$user_id",
                            user: "$name",
                            email: "$email",
                            phone: "$number",
                        }
                    }
                ]);

                let options = { 'page': req.query.page_no, 'limit': req.query.page_limit };

                let events = await recipientModel.aggregatePaginate(aggregate, options);

                return events;
            }

            conditions['$and'] = and_clauses;

            let aggregate = attendingUserModel.aggregate([
                { $match: { "isDeleted": false } },
                {
                    $lookup: {
                        from: "card_envelope_events",
                        let: { cardEnvelopeEventId: "$card_envelope_event_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$cardEnvelopeEventId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                        ],
                        as: "event_data"
                    }
                },
                { $unwind: { path: "$event_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "card_envelopes",
                        let: { cardEnvelopeId: "$card_envelope_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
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
                        from: "recipients",
                        let: { cardEnvelopeId: "$card_envelope_data._id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ["$isRemovedFromEvent", false] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            { $project: { name: 1, email: 1, isDeleted: 1 } }
                        ],
                        as: "guest_data"
                    }
                },
                { $match: conditions },
                {
                    $lookup: {
                        from: "users",
                        let: { userId: "$user_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$userId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    name: "$fullName",
                                    email: "$email",
                                    phone: "$phone"
                                }
                            }
                        ],
                        as: "user_data"
                    }
                },
                { $unwind: { path: "$user_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "event_question_responses",
                        let: { cardEnvelopeEventId: "$event_data._id", userId: "$user_data._id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$card_envelope_event_id', "$$cardEnvelopeEventId"] },
                                            { $eq: ['$user_id', "$$userId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $lookup: {
                                    from: "card_envelope_questions",
                                    let: { questionId: "$question_id" },
                                    pipeline: [
                                        {
                                            $match: {
                                                $expr: {
                                                    $eq: ["$_id", "$$questionId"]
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
                                        }
                                    ],
                                    as: "question_data"
                                }
                            },
                            {
                                $unwind: { path: "$question_data", preserveNullAndEmptyArrays: true }
                            }
                        ],
                        as: "question_response_data"
                    }
                },
                {
                    $project: {
                        user_id: "$user_data._id",
                        user: "$user_data.name",
                        email: "$user_data.email",
                        phone: "$user_data.phone",
                        question_responses: "$question_response_data",
                        question: "$question_response_data.question",
                        options: "$question_response_data.options",
                        isEnabled: "$question_response_data.isEnabled",
                        added_by: "$question_response_data.added_by",
                        isDeleted: "$question_response_data.isDeleted"
                    }
                }
            ]);

            let options = { 'page': req.query.page_no, 'limit': req.query.page_limit };

            let events = await attendingUserModel.aggregatePaginate(aggregate, options);

            return events;
        } catch (e) {
            throw (e);
        }
    },




    getEventUserDetails: async (eventId, userId) => {
        try {
            let conditions = {};
            let and_clauses = [];

            // if (_.has(req.query, 'type') && req.query.type === "Attend") {
            //     and_clauses.push({ "event_data._id": mongoose.Types.ObjectId(req.query.card_envelope_event_id), "status": "Attend", "isDeleted": false });
            // } else if (_.has(req.query, 'type') && req.query.type === "Not Attend") {
            //     and_clauses.push({ "_id": mongoose.Types.ObjectId(req.query.card_envelope_event_id),  "status": "Not Attend","isDeleted": false });
            // } else {
            //     and_clauses.push({ "guest_data.email": { $eq: "$user_data.email" },  "status": "Not Attend","isDeleted": false });
            // }

            // and_clauses.push({ "event_data._id": { $eq: mongoose.Types.ObjectId(eventId) }, "user_data._id": { $eq: mongoose.Types.ObjectId(userId) }, "isDeleted": false });

            conditions['$and'] = and_clauses;

            let aggregate = attendingUserModel.aggregate([
                { $match: { "user_id": mongoose.Types.ObjectId(userId), "card_envelope_event_id": mongoose.Types.ObjectId(eventId), "isRemovedFromEvent": false, "isDeleted": false } },
                {
                    $lookup: {
                        from: "card_envelope_events",
                        let: { cardEnvelopeEventId: "$card_envelope_event_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$cardEnvelopeEventId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                        ],
                        as: "event_data"
                    }
                },
                { $unwind: { path: "$event_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "card_envelopes",
                        let: { cardEnvelopeId: "$card_envelope_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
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
                        from: "users",
                        let: { userId: "$user_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$userId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    name: "$fullName",
                                    email: "$email",
                                    phone: "$phone"
                                }
                            }
                        ],
                        as: "user_data"
                    }
                },
                { $unwind: { path: "$user_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "card_envelope_questions",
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
                        as: "question_data"
                    }
                },
                {
                    $lookup: {
                        from: "event_question_responses",
                        let: { cardEnvelopeEventId: "$event_data._id", userId: mongoose.Types.ObjectId(userId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$user_id', "$$userId"] },
                                            { $eq: ['$card_envelope_event_id', "$$cardEnvelopeEventId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: "question_response_data"
                    }
                },
                {
                    $project: {
                        user_data: 1,
                        event_data: 1,
                        card_envelope_data: 1,
                        question_data: 1,
                        question_response_data: {
                            $map: {
                                input: "$question_data",
                                as: "question",
                                in: {
                                    question: "$$question.question",
                                    answer: {
                                        $let: {
                                            vars: {
                                                answerObj: {
                                                    $arrayElemAt: [
                                                        {
                                                            $filter: {
                                                                input: "$question_response_data",
                                                                as: "response",
                                                                cond: { $eq: ["$$response.question_id", "$$question._id"] }
                                                            }
                                                        },
                                                        0
                                                    ]
                                                }
                                            },
                                            in: "$$answerObj.answer"
                                        }
                                    },
                                    isEnabled: "$$question.isEnabled"
                                }
                            }
                        }
                    }
                },
                {
                    $project: {
                        event_data: 0,
                        card_envelope_data: 0,
                        question_data: 0
                    }
                }
            ]);

            return aggregate;
        } catch (e) {
            throw (e);
        }
    },

};

module.exports = attendingUserRepository;