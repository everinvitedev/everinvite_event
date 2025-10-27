const mongoose = require('mongoose');
const cardEnvelopeEventModel = require('card/models/card_envelope_event.model');
const perPage = config.other.pageLimit;


const cardEnvelopeEventRepository = {

    getById: async (id) => {
        try {
            let cms = await cardEnvelopeEventModel.findById(id).lean().exec();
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
            let cms = await cardEnvelopeEventModel.findOne(params).exec();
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
            let recordCount = await cardEnvelopeEventModel.countDocuments(params);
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
            let datas = await cardEnvelopeEventModel.distinct(field, params);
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
            let cms = await cardEnvelopeEventModel.find(params).exec();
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
            let datas = await cardEnvelopeEventModel.create(data);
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
            let datas = await cardEnvelopeEventModel.insertMany(data);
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
            let cms = await cardEnvelopeEventModel.findById(id);
            if (cms) {
                let cmsDelete = await cardEnvelopeEventModel.deleteOne({ _id: id }).exec();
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
            let cmsDelete = await cardEnvelopeEventModel.deleteMany({ _id: { $in: ids } }).exec();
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
            let cms = await cardEnvelopeEventModel.findByIdAndUpdate(id, data, { new: true });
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



    getUserEvents: async (req, userId, userEmail) => {
        try {
            let conditions = {};
            let and_clauses = [];

            if (_.has(req.query, 'type') && req.query.type === "Active") {
                and_clauses.push({
                    $or: [
                        { "user_id": mongoose.Types.ObjectId(userId) },
                        { "user_data._id": mongoose.Types.ObjectId(userId) }
                    ],
                    "event_date": { $gte: new Date() }
                });
            } else {
                and_clauses.push({
                    $or: [
                        { "user_id": mongoose.Types.ObjectId(userId) },
                        { "user_data._id": mongoose.Types.ObjectId(userId) }
                    ],
                    "event_date": { $lt: new Date() }
                });
            }

            conditions['$and'] = and_clauses;

            let aggregate = cardEnvelopeEventModel.aggregate([
                { $match: { "isDeleted": false } },
                {
                    $lookup: {
                        from: "attending_users",
                        let: { cardEnvelopeEventId: "$_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$card_envelope_event_id', "$$cardEnvelopeEventId"] },
                                            { $eq: ["$isRemovedFromEvent", false] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                        ],
                        as: "attending_user_data"
                    }
                },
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
                        from: "template_managements",
                        let: { templateId: "$card_envelope_data.template_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$templateId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: "template_data"
                    }
                },
                { $unwind: { path: "$template_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "upload_your_owns",
                        let: { cardEnvelopeId: "$card_envelope_id" },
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
                        as: "upload_your_own_data"
                    }
                },
                { $unwind: { path: "$upload_your_own_data", preserveNullAndEmptyArrays: true } },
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
                        from: "card_backgrounds",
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
                        from: "recipients",
                        let: { cardEnvelopeId: "$card_envelope_data._id", userEmail: userEmail.trim() },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ['$email', "$$userEmail"] },
                                            { $eq: ["$isRemovedFromEvent", false] },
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
                        as: "recipient_data"
                    }
                },
                { $unwind: { path: "$recipient_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "users",
                        let: { userEmail: "$recipient_data.email" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$email', "$$userEmail"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    name: 1,
                                    email: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "user_data"
                    }
                },
                { $unwind: { path: "$user_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "attending_users",
                        let: { cardEnvelopeEventId: "$_id", userId: mongoose.Types.ObjectId(userId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$card_envelope_event_id', "$$cardEnvelopeEventId"] },
                                            { $eq: ['$user_id', "$$userId"] },
                                            { $eq: ["$isRemovedFromEvent", false] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    user_id: "$user_id",
                                    status: "$status",
                                    isDeleted: "$isDeleted"
                                }
                            }
                        ],
                        as: "token_user_response"
                    }
                },
                { $unwind: { path: "$token_user_response", preserveNullAndEmptyArrays: true } },
                { $match: conditions },
                {
                    $project: {
                        event_name: "$event_name",
                        event_date: "$event_date",
                        event_timezone: "$event_timezone",
                        event_time: "$event_time",
                        event_location: "$event_location",
                        isCancelled: "$isCancelled",
                        location: "$location",
                        template_slug: "$template_data.slug",
                        role: {
                            $cond: {
                                if: { $eq: ["$user_id", userId] },
                                then: "Host",
                                else: { $cond: { if: { $eq: ["$recipient_data.isCoHost", true] }, then: "Co-host", else: "Guest" } }
                            }
                        },
                        card_envelope_data: "$card_envelope_data",
                        envelope_data: "$envelope_data",
                        liner_data: "$liner_data",
                        attending_user_data: "$attending_user_data",
                        background_data: "$background_data",
                        recipient_data: "$recipient_data",
                        file: "$template_data.file",
                        upload_type: "$template_data.upload_type",
                        card_text: "$card_envelope_data.card_text",
                        upload_own_file: "$upload_your_own_data.file",
                        upload_own_file_style: "$upload_your_own_data.file_style",
                        upload_own_upload_type: "$upload_your_own_data.upload_type",
                        user_data: "$user_data",
                        attend_status: "$attending_user_data.status",
                        attend_count: {
                            $size: {
                                $filter: {
                                    input: "$attending_user_data",
                                    as: "user",
                                    cond: { $eq: ["$$user.status", "Attend"] }
                                }
                            }
                        },
                        not_attend_count: {
                            $size: {
                                $filter: {
                                    input: "$attending_user_data",
                                    as: "user",
                                    cond: { $eq: ["$$user.status", "Not Attend"] }
                                }
                            }
                        },
                        token_user_response: "$token_user_response",
                        isDeleted: "$isDeleted",
                        createdAt: "$createdAt"
                    }
                },
                {
                    $sort: { createdAt: -1 }
                },
                {
                    $project: {
                        attending_user_data: 0,
                        card_envelope_data: 0,
                        recipient_data: 0,
                        user_data: 0,
                        template_data: 0,
                        upload_your_own_data: 0,
                    }
                }
            ]);

            let options = { 'page': req.query.page_no, 'limit': req.query.page_limit };

            let events = await cardEnvelopeEventModel.aggregatePaginate(aggregate, options);

            return events;
        } catch (e) {
            throw (e);
        }
    },




    getEventDetails: async (eventId, userId) => {
        try {
            let aggregate = await cardEnvelopeEventModel.aggregate([
                { $match: { "_id": eventId, "isDeleted": false } },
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
                        from: "template_managements",
                        let: { templateId: "$card_envelope_data.template_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$templateId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: "template_data"
                    }
                },
                { $unwind: { path: "$template_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "upload_your_owns",
                        let: { cardEnvelopeId: "$card_envelope_id" },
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
                        as: "upload_your_own_data"
                    }
                },
                { $unwind: { path: "$upload_your_own_data", preserveNullAndEmptyArrays: true } },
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
                            { $project: { name: 1, isDeleted: 1 } }
                        ],
                        as: "guest_data"
                    }
                },
                {
                    $lookup: {
                        from: "attending_users",
                        let: { cardEnvelopeEventId: "$_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$card_envelope_event_id', "$$cardEnvelopeEventId"] },
                                            { $eq: ["$isRemovedFromEvent", false] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: "attending_user_data"
                    }
                },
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
                        let: { cardEnvelopeEventId: "$_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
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
                    $lookup: {
                        from: "chat_rooms",
                        let: { cardEnvelopeEventId: "$_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$card_envelope_event_id', "$$cardEnvelopeEventId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: "chat_room_data"
                    }
                },
                {
                    $lookup: {
                        from: "users",
                        let: { userId: mongoose.Types.ObjectId(userId) },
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
                            { $project: { name: 1, email: 1, isDeleted: 1 } }
                        ],
                        as: "user_data"
                    }
                },
                { $unwind: { path: "$user_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "recipients",
                        let: { cardEnvelopeId: "$card_envelope_data._id", userEmail: "$user_data.email" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ['$email', "$$userEmail"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            { $project: { name: 1, email: 1, number: 1, isCoHost: 1, isRemovedFromEvent: 1, isDeleted: 1 } }
                        ],
                        as: "recipient_data"
                    }
                },
                { $unwind: { path: "$recipient_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "attending_users",
                        let: { loggedInUserId: "$user_data._id", cardEnvelopeEventId: mongoose.Types.ObjectId(eventId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$user_id', "$$loggedInUserId"] },
                                            { $eq: ['$card_envelope_event_id', "$$cardEnvelopeEventId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    user_id: 1,
                                    status: 1,
                                    user_comment: 1,
                                    isRemovedFromEvent: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "attending_data"
                    }
                },
                { $unwind: { path: "$attending_data", preserveNullAndEmptyArrays: true } },
                {
                    $addFields: {
                        variant: "$template_data.variant",
                        role: {
                            $cond: {
                                if: { $eq: ["$user_id", mongoose.Types.ObjectId(userId)] },
                                then: "Host",
                                else: { $cond: { if: { $eq: ["$recipient_data.isCoHost", true] }, then: "Co-host", else: "Guest" } }
                            }
                        },
                        file: "$template_data.file",
                        upload_type: "$template_data.upload_type",
                        upload_own_file: "$upload_your_own_data.file",
                        upload_own_upload_type: "$upload_your_own_data.upload_type",
                        upload_own_file_style: "$upload_your_own_data.file_style",
                        mergedQuestions: {
                            $map: {
                                input: "$question_data",
                                as: "question",
                                in: {
                                    question: "$$question.question",
                                    options: "$$question.options",
                                    isEnabled: "$$question.isEnabled",
                                    added_by: "$$question.added_by",
                                    isDeleted: "$$question.isDeleted",
                                    responses: {
                                        $filter: {
                                            input: "$question_response_data",
                                            as: "response",
                                            cond: { $eq: ["$$response.question_id", "$$question._id"] }
                                        }
                                    },
                                    answerCounts: {
                                        $map: {
                                            input: "$$question.options",
                                            as: "option",
                                            in: {
                                                answer: "$$option",
                                                count: {
                                                    $size: {
                                                        $filter: {
                                                            input: {
                                                                $filter: {
                                                                    input: "$question_response_data",
                                                                    as: "response",
                                                                    cond: { $eq: ["$$response.question_id", "$$question._id"] }
                                                                }
                                                            },
                                                            as: "filteredResponse",
                                                            cond: { $eq: ["$$filteredResponse.answer", "$$option"] }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        },
                        attend_count: {
                            $size: {
                                $filter: {
                                    input: "$attending_user_data",
                                    as: "user",
                                    cond: { $eq: ["$$user.status", "Attend"] }
                                }
                            }
                        },
                        not_attend_count: {
                            $size: {
                                $filter: {
                                    input: "$attending_user_data",
                                    as: "user",
                                    cond: { $eq: ["$$user.status", "Not Attend"] }
                                }
                            }
                        },
                        total_guest_count: { $size: "$guest_data" },
                        isResponded: {
                            $cond: {
                                if: {
                                    $or: [
                                        { $eq: ["$attending_data.isRemovedFromEvent", true] },
                                        { $eq: ["$recipient_data.isRemovedFromEvent", true] }
                                    ]
                                },
                                then: "Removed",
                                else: {
                                    $cond: {
                                        if: { $eq: ["$attending_data.status", "Attend"] },
                                        then: "Attending",
                                        else: {
                                            $cond: {
                                                if: { $eq: ["$attending_data.status", "Not Attend"] },
                                                then: "Not Attending",
                                                else: "Not Responded"
                                            }
                                        }
                                    }
                                }
                            }
                        },
                        isChatRoomCreated: { $cond: { if: { $gt: [{ $size: "$chat_room_data" }, 0] }, then: true, else: false } }
                    }
                },
                {
                    $addFields: {
                        total_response_count: { $add: [{ $ifNull: ["$attend_count", 0] }, { $ifNull: ["$not_attend_count", 0] }] }
                    }
                },
                {
                    $addFields: {
                        not_replied_count: { $subtract: [{ $ifNull: ["$total_guest_count", 0] }, { $ifNull: ["$total_response_count", 0] }] },
                        hasChatAccess: { $in: [mongoose.Types.ObjectId(userId), "$attending_user_data.user_id"] }
                    }
                },
                {
                    $project: {
                        guest_data: 0,
                        attending_user_data: 0,
                        question_data: 0,
                        question_response_data: 0,
                        template_data: 0,
                        upload_your_own_data: 0,
                        chat_room_data: 0,
                        recipient_data: 0
                    }
                }
            ]);

            return aggregate;
        } catch (e) {
            throw e;
        }
    },



    getAllNextDayInvitations: async (startOfDay, endOfDay) => {
        try {
            let conditions = {};
            let and_clauses = [];

            conditions['$and'] = and_clauses;

            let aggregate = await cardEnvelopeEventModel.aggregate([
                { $match: { 'event_date': { $gte: startOfDay, $lte: endOfDay }, "isCancelled": false, "isDeleted": false } },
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
                        from: "template_managements",
                        let: { templateId: "$card_envelope_data.template_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$templateId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: "template_data"
                    }
                },
                { $unwind: { path: "$template_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "upload_your_owns",
                        let: { cardEnvelopeId: "$card_envelope_id" },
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
                        as: "upload_your_own_data"
                    }
                },
                { $unwind: { path: "$upload_your_own_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "card_bookings",
                        let: { cardEnvelopeId: "$card_envelope_id" },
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
                        as: "booking_data"
                    }
                },
                { $unwind: { path: "$booking_data", preserveNullAndEmptyArrays: true } },
                { $match: { "template_data.type": "Invitation" } },
                {
                    $project: {
                        _id: "$_id",
                        card_envelope_id: "$card_envelope_data._id",
                        event_name: "$event_name",
                        event_date: "$event_date",
                        event_time: "$event_time",
                        event_timezone: "$event_timezone",
                        event_location: "$event_location",
                        recipient_ids: "$booking_data.recipient_ids",
                        isCancelled: "$isCancelled",
                        isDeleted: "$isDeleted"
                    }
                }
            ]);

            return aggregate;
        } catch (e) {
            throw (e);
        }
    },



};

module.exports = cardEnvelopeEventRepository;