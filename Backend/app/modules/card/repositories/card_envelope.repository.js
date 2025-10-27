const mongoose = require('mongoose');
const cardEnvelopeRepo = require('card/models/card_envelope.model');
const perPage = config.other.pageLimit;


const cardEnvelopeRepository = {

    getById: async (id) => {
        try {
            let cms = await cardEnvelopeRepo.findById(id).lean().exec();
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
            let cms = await cardEnvelopeRepo.findOne(params).exec();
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
            let recordCount = await cardEnvelopeRepo.countDocuments(params);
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
            let datas = await cardEnvelopeRepo.distinct(field, params);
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
            let cms = await cardEnvelopeRepo.find(params).exec();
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
            let datas = await cardEnvelopeRepo.create(data);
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
            let cms = await cardEnvelopeRepo.findById(id);
            if (cms) {
                let cmsDelete = await cardEnvelopeRepo.deleteOne({ _id: id }).exec();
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
            let cms = await cardEnvelopeRepo.findByIdAndUpdate(id, data, { new: true });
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

    getCardEnvelopeDetailsForReceiverEndByRecipientId: async (req, cardEnvelopeId, recipientId) => {
        try {
            let aggregate = await cardEnvelopeRepo.aggregate([
                { $match: { "_id": cardEnvelopeId, "isDeleted": false } },
                {
                    $lookup: {
                        from: "template_managements",
                        let: { templateId: "$template_id" },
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
                            },
                            {
                                $project: {
                                    type: "$type",
                                    title: "$title",
                                    file: "$file",
                                    description: "$description",
                                    upload_type: "$upload_type",
                                    slug: "$slug",
                                    variant: "$variant",
                                    subcategory_id: "$subcategory_id",
                                    isfeature: "$isfeature",
                                    status: "$status",
                                    isDeleted: "$isDeleted",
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
                        let: { uploadYourOwnId: "$upload_your_own_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$uploadYourOwnId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    upload_type: 1,
                                    file: 1,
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
                        from: "seals",
                        let: { sealId: "$seal_id" },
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
                        let: { linerId: "$envelope_liner_id" },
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
                        let: { stampId: "$stamp_id" },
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
                        let: { cardEnvelopeId: "$_id" },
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
                        from: "envelope_stickers",
                        let: { cardEnvelopeId: "$_id" },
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
                        let: { cardEnvelopeId: "$_id", recipientId: mongoose.Types.ObjectId(recipientId) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$recipientId"] },
                                            { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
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
                { $unwind: { path: "$recipient_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "card_envelope_events",
                        let: { cardEnvelopeId: "$_id" },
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
                                $project: {
                                    user_id: "$user_id",
                                    event_name: "$event_name",
                                    event_date: "$event_date",
                                    event_time: "$event_time",
                                    event_timezone: "$event_timezone",
                                    event_location: "$event_location",
                                    location: "$location",
                                    host_name: "$host_name",
                                    host_phone: "$host_phone",
                                    notes: "$notes",
                                    // co_hosts: "$co_hosts",
                                    isDeleted: "$isDeleted",
                                }
                            }
                        ],
                        as: "event_data"
                    }
                },
                { $unwind: { path: "$event_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "recipients",
                        let: { cardEnvelopeId: "$_id" },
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
                                $project: {
                                    name: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "guest_data"
                    }
                },
                {
                    $lookup: {
                        from: "card_envelope_questions",
                        let: { cardEnvelopeId: "$_id" },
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
                                $project: {
                                    _id: "$_id",
                                    question: "$question",
                                    options: "$options",
                                    isEnabled: "$isEnabled",
                                    added_by: "$added_by",
                                    isDeleted: "$isDeleted",
                                }
                            }
                        ],
                        as: "question_data"
                    }
                },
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
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "logged_in_user_data"
                    }
                },
                { $unwind: { path: "$logged_in_user_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "event_question_responses",
                        let: { cardEnvelopeEventId: "$event_data._id", userId: "$logged_in_user_data._id" },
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
                    $lookup: {
                        from: "attending_users",
                        let: { loggedInUserId: "$logged_in_user_data._id", cardEnvelopeId: mongoose.Types.ObjectId(cardEnvelopeId), cardEnvelopeEventId: "$event_data._id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$user_id', "$$loggedInUserId"] },
                                            { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ['$card_envelope_event_id', "$$cardEnvelopeEventId"] },
                                            { $eq: ["$isRemovedFromEvent", false] },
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
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "attending_data"
                    }
                },
                { $unwind: { path: "$attending_data", preserveNullAndEmptyArrays: true } },
                {
                    $addFields: { isAttendingInEvent: { $cond: { if: { $eq: ["$attending_data.status", "Attend"] }, then: true, else: false } } }
                },
                {
                    $addFields: {
                        question_answer_response: {
                            $map: {
                                input: "$question_data",
                                as: "question",
                                in: {
                                    question_id: "$$question._id",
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
                                    }
                                }
                            }
                        }
                    }
                },
                {
                    $project: {
                        logged_in_user_data: 0,
                        question_response_data: 0
                    }
                }
            ]);

            return aggregate;
        } catch (e) {
            throw (e);
        }
    },



    getCardEnvelopeDetailsForReceiverEndByUserId: async (req, cardEnvelopeId, userId) => {
        try {
            let aggregate = await cardEnvelopeRepo.aggregate([
                { $match: { "_id": cardEnvelopeId, "isDeleted": false } },
                {
                    $lookup: {
                        from: "template_managements",
                        let: { templateId: "$template_id" },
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
                            },
                            {
                                $project: {
                                    type: "$type",
                                    title: "$title",
                                    file: "$file",
                                    description: "$description",
                                    upload_type: "$upload_type",
                                    slug: "$slug",
                                    variant: "$variant",
                                    subcategory_id: "$subcategory_id",
                                    isfeature: "$isfeature",
                                    status: "$status",
                                    isDeleted: "$isDeleted",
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
                        let: { uploadYourOwnId: "$upload_your_own_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$uploadYourOwnId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    upload_type: 1,
                                    file: 1,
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
                        from: "seals",
                        let: { sealId: "$seal_id" },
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
                        let: { linerId: "$envelope_liner_id" },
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
                        let: { stampId: "$stamp_id" },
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
                        let: { cardEnvelopeId: "$_id" },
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
                        from: "envelope_stickers",
                        let: { cardEnvelopeId: "$_id" },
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
                // {
                //     $lookup: {
                //         from: "recipients",
                //         let: { cardEnvelopeId: "$_id", recipientId: mongoose.Types.ObjectId(recipientId) },
                //         pipeline: [
                //             {
                //                 $match: {
                //                     $expr: {
                //                         $and: [
                //                             { $eq: ['$_id', "$$recipientId"] },
                //                             { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                //                             { $eq: ["$isDeleted", false] }
                //                         ]
                //                     }
                //                 }
                //             },
                //             {
                //                 $project: {
                //                     _id: 1,
                //                     name: 1,
                //                     number: 1,
                //                     email: 1,
                //                     type: 1,
                //                     message: 1,
                //                     text: 1,
                //                     text_color: 1,
                //                     isDeleted: 1
                //                 }
                //             }
                //         ],
                //         as: "recipient_data"
                //     }
                // },
                // { $unwind: { path: "$recipient_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "card_envelope_events",
                        let: { cardEnvelopeId: "$_id" },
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
                                $project: {
                                    user_id: "$user_id",
                                    event_name: "$event_name",
                                    event_date: "$event_date",
                                    event_time: "$event_time",
                                    event_timezone: "$event_timezone",
                                    event_location: "$event_location",
                                    location: "$location",
                                    host_name: "$host_name",
                                    host_phone: "$host_phone",
                                    notes: "$notes",
                                    // co_hosts: "$co_hosts",
                                    isDeleted: "$isDeleted",
                                }
                            }
                        ],
                        as: "event_data"
                    }
                },
                { $unwind: { path: "$event_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "recipients",
                        let: { cardEnvelopeId: "$_id" },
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
                                $project: {
                                    name: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "guest_data"
                    }
                },
                {
                    $lookup: {
                        from: "card_envelope_questions",
                        let: { cardEnvelopeId: "$_id" },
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
                                $project: {
                                    _id: "$_id",
                                    question: "$question",
                                    options: "$options",
                                    isEnabled: "$isEnabled",
                                    added_by: "$added_by",
                                    isDeleted: "$isDeleted",
                                }
                            }
                        ],
                        as: "question_data"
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
                            {
                                $project: {
                                    _id: 1,
                                    name: 1,
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "logged_in_user_data"
                    }
                },
                { $unwind: { path: "$logged_in_user_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "event_question_responses",
                        let: { cardEnvelopeEventId: "$event_data._id", userId: "$logged_in_user_data._id" },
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
                    $lookup: {
                        from: "attending_users",
                        let: { loggedInUserId: "$logged_in_user_data._id", cardEnvelopeId: mongoose.Types.ObjectId(cardEnvelopeId), cardEnvelopeEventId: "$event_data._id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$user_id', "$$loggedInUserId"] },
                                            { $eq: ['$card_envelope_id', "$$cardEnvelopeId"] },
                                            { $eq: ['$card_envelope_event_id', "$$cardEnvelopeEventId"] },
                                            { $eq: ["$isRemovedFromEvent", false] },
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
                                    isDeleted: 1
                                }
                            }
                        ],
                        as: "attending_data"
                    }
                },
                { $unwind: { path: "$attending_data", preserveNullAndEmptyArrays: true } },
                {
                    $addFields: { isAttendingInEvent: { $cond: { if: { $eq: ["$attending_data.status", "Attend"] }, then: true, else: false } } }
                },
                {
                    $addFields: {
                        question_answer_response: {
                            $map: {
                                input: "$question_data",
                                as: "question",
                                in: {
                                    question_id: "$$question._id",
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
                                    }
                                }
                            }
                        }
                    }
                },
                {
                    $project: {
                        logged_in_user_data: 0,
                        question_response_data: 0
                    }
                }
            ]);

            return aggregate;
        } catch (e) {
            throw (e);
        }
    },



    getCardEnvelopeDetailsForSenderEnd: async (req, cardEnvelopeId) => {
        try {
            let aggregate = await cardEnvelopeRepo.aggregate([
                { $match: { "_id": cardEnvelopeId, "isDeleted": false } },
                {
                    $lookup: {
                        from: "card_bookings",
                        let: { cardEnvelopeId: "$_id" },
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
                                $project: {
                                    card_sending_date: "$card_sending_date",
                                    status: "$status",
                                    isDeleted: "$isDeleted",
                                }
                            }
                        ],
                        as: "booking_data"
                    }
                },
                { $unwind: { path: "$booking_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "template_managements",
                        let: { templateId: "$template_id" },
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
                            },
                            {
                                $project: {
                                    type: "$type",
                                    title: "$title",
                                    file: "$file",
                                    description: "$description",
                                    upload_type: "$upload_type",
                                    slug: "$slug",
                                    variant: "$variant",
                                    isfeature: "$isfeature",
                                    status: "$status",
                                    isDeleted: "$isDeleted",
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
                        let: { uploadYourOwnId: "$upload_your_own_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$uploadYourOwnId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    _id: 1,
                                    upload_type: 1,
                                    file: 1,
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
                        from: "seals",
                        let: { sealId: "$seal_id" },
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
                        let: { linerId: "$envelope_liner_id" },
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
                        let: { stampId: "$stamp_id" },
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
                        let: { cardEnvelopeId: "$_id" },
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
                        from: "envelope_stickers",
                        let: { cardEnvelopeId: "$_id" },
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
                        let: { cardEnvelopeId: "$_id" },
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
                // { $unwind: { path: "$recipient_data", preserveNullAndEmptyArrays: true } },
            ]);

            return aggregate;
        } catch (e) {
            throw (e);
        }
    }

};

module.exports = cardEnvelopeRepository;