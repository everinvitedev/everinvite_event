const mongoose = require('mongoose');
const cardBookingInfo = require('card_booking/models/card_booking.model');
const perPage = config.other.pageLimit;


const cardBookingRepository = {

    getById: async (id) => {
        try {
            let cms = await cardBookingInfo.findById(id).lean().exec();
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
            let cms = await cardBookingInfo.findOne(params).exec();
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
            let recordCount = await cardBookingInfo.countDocuments(params);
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
            let datas = await cardBookingInfo.distinct(field, params);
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
            let cms = await cardBookingInfo.find(params).exec();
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
            let datas = await cardBookingInfo.create(data);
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
            let cms = await cardBookingInfo.findById(id);
            if (cms) {
                let cmsDelete = await cardBookingInfo.deleteOne({ _id: id }).exec();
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
            let cms = await cardBookingInfo.findByIdAndUpdate(id, data, { new: true });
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


    getActiveCardBookings: async (req) => {
        try {
            let currentDate = new Date();

            let aggregate = cardBookingInfo.aggregate([
                { $match: { "user_id": mongoose.Types.ObjectId(req.user._id), "multiple_card_envelope_id": null, "card_sending_date": { $gte: currentDate }, "status": { $in: ["Paid", "Pending"] }, "isDeleted": false } },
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
                            },
                            {
                                $project: {
                                    template_id: "$template_id",
                                    upload_your_own_id: "$upload_your_own_id",
                                    isDeleted: "$isDeleted",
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
                        let: { uploadYourOwnId: "$card_envelope_data.upload_your_own_id" },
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
                                    upload_type: "$upload_type",
                                    file: "$file",
                                    file_style: "$file_style",
                                    isDeleted: "$isDeleted",
                                }
                            }
                        ],
                        as: "upload_your_own_data"
                    }
                },
                { $unwind: { path: "$upload_your_own_data", preserveNullAndEmptyArrays: true } },
                {
                    $project: {
                        card_envelope_id: "$card_envelope_data._id",
                        template_id: "$template_data._id",
                        template_type: "$template_data.type",
                        template_title: "$template_data.title",
                        template_file: "$template_data.file",
                        template_upload_type: "$template_data.upload_type",
                        your_own_upload_type: "$upload_your_own_data.upload_type",
                        your_own_file: "$upload_your_own_data.file",
                        your_own_file_style: "$upload_your_own_data.file_style",
                        template_slug: "$template_data.slug",
                        booking_date: "$createdAt",
                        sending_date: "$card_sending_date",
                        isDeleted: "$isDeleted"
                    }
                },
                { $match: { "template_type": "Greeting" } },
                {
                    $sort: { "sending_date": -1 }
                }
            ]);

            let options = { page: req.query.page, limit: req.query.perpage };

            let allBookings = await cardBookingInfo.aggregatePaginate(aggregate, options);

            return allBookings;
        } catch (e) {
            throw (e);
        }
    },


    getClosedCardBookings: async (req) => {
        try {
            let currentDate = new Date();

            let aggregate = cardBookingInfo.aggregate([
                { $match: { "user_id": mongoose.Types.ObjectId(req.user._id), "multiple_card_envelope_id": null, "card_sending_date": { $lt: currentDate }, "status": { $in: ["Paid", "Pending"] }, "isDeleted": false } },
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
                            },
                            {
                                $project: {
                                    template_id: "$template_id",
                                    upload_your_own_id: "$upload_your_own_id",
                                    isDeleted: "$isDeleted",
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
                        let: { uploadYourOwnId: "$card_envelope_data.upload_your_own_id" },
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
                                    upload_type: "$upload_type",
                                    file: "$file",
                                    file_style: "$file_style",
                                    isDeleted: "$isDeleted",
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
                    $project: {
                        card_envelope_id: "$card_envelope_data._id",
                        template_id: "$template_data._id",
                        template_type: "$template_data.type",
                        template_title: "$template_data.title",
                        template_file: "$template_data.file",
                        template_upload_type: "$template_data.upload_type",
                        template_slug: "$template_data.slug",
                        your_own_upload_type: "$upload_your_own_data.upload_type",
                        your_own_file: "$upload_your_own_data.file",
                        your_own_file_style: "$upload_your_own_data.file_style",
                        booking_date: "$createdAt",
                        sending_date: "$card_sending_date",
                        recipients: "$recipient_data",
                        isDeleted: "$isDeleted"
                    }
                },
                { $match: { "template_type": "Greeting" } },
                {
                    $sort: { "sending_date": -1 }
                }
            ]);

            let options = { page: req.query.page, limit: req.query.perpage };

            let allBookings = await cardBookingInfo.aggregatePaginate(aggregate, options);

            return allBookings;
        } catch (e) {
            throw (e);
        }
    },


    getMultipleActiveCardBookings: async (req) => {
        try {
            let currentDate = new Date();

            let aggregate = cardBookingInfo.aggregate([
                { $match: { "user_id": mongoose.Types.ObjectId(req.user._id), "card_envelope_id": null, "card_sending_date": { $gte: currentDate }, "status": { $in: ["Paid", "Pending"] }, "card_envelope_id": null, "isDeleted": false } },
                {
                    $lookup: {
                        from: "multiple_card_envelopes",
                        let: { cardEnvelopeId: "$multiple_card_envelope_id" },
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
                            },
                            {
                                $project: {
                                    template_id: "$template_id",
                                    upload_your_own_id: "$upload_your_own_id",
                                    isDeleted: "$isDeleted",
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
                        let: { uploadYourOwnId: "$card_envelope_data.upload_your_own_id" },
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
                                    upload_type: "$upload_type",
                                    file: "$file",
                                    file_style: "$file_style",
                                    isDeleted: "$isDeleted",
                                }
                            }
                        ],
                        as: "upload_your_own_data"
                    }
                },
                { $unwind: { path: "$upload_your_own_data", preserveNullAndEmptyArrays: true } },
                {
                    $project: {
                        card_envelope_id: "$card_envelope_data._id",
                        template_id: "$template_data._id",
                        template_type: "$template_data.type",
                        template_title: "$template_data.title",
                        template_file: "$template_data.file",
                        template_upload_type: "$template_data.upload_type",
                        template_description: "$template_data.description",
                        your_own_upload_type: "$upload_your_own_data.upload_type",
                        your_own_file: "$upload_your_own_data.file",
                        your_own_file_style: "$upload_your_own_data.file_style",
                        template_slug: "$template_data.slug",
                        booking_date: "$createdAt",
                        sending_date: "$card_sending_date",
                        isDeleted: "$isDeleted"
                    }
                },
                {
                    $sort: { "sending_date": -1 }
                }
            ]);

            let options = { page: req.query.page, limit: req.query.perpage };

            let allBookings = await cardBookingInfo.aggregatePaginate(aggregate, options);

            return allBookings;
        } catch (e) {
            throw (e);
        }
    },


    getMultipleClosedCardBookings: async (req) => {
        try {
            let currentDate = new Date();

            let aggregate = cardBookingInfo.aggregate([
                { $match: { "user_id": mongoose.Types.ObjectId(req.user._id), "card_envelope_id": null, "card_sending_date": { $lt: currentDate }, "status": { $in: ["Paid", "Pending"] }, "card_envelope_id": null, "isDeleted": false } },
                {
                    $lookup: {
                        from: "multiple_card_envelopes",
                        let: { cardEnvelopeId: "$multiple_card_envelope_id" },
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
                            },
                            {
                                $project: {
                                    template_id: "$template_id",
                                    upload_your_own_id: "$upload_your_own_id",
                                    isDeleted: "$isDeleted",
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
                        let: { uploadYourOwnId: "$card_envelope_data.upload_your_own_id" },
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
                                    upload_type: "$upload_type",
                                    file: "$file",
                                    file_style: "$file_style",
                                    isDeleted: "$isDeleted",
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
                    $project: {
                        card_envelope_id: "$card_envelope_data._id",
                        template_id: "$template_data._id",
                        template_type: "$template_data.type",
                        template_title: "$template_data.title",
                        template_description: "$template_data.description",
                        template_file: "$template_data.file",
                        template_upload_type: "$template_data.upload_type",
                        template_slug: "$template_data.slug",
                        your_own_upload_type: "$upload_your_own_data.upload_type",
                        your_own_file: "$upload_your_own_data.file",
                        your_own_file_style: "$upload_your_own_data.file_style",
                        booking_date: "$createdAt",
                        sending_date: "$card_sending_date",
                        recipients: "$recipient_data",
                        isDeleted: "$isDeleted"
                    }
                },
                {
                    $sort: { "sending_date": -1 }
                }
            ]);

            let options = { page: req.query.page, limit: req.query.perpage };

            let allBookings = await cardBookingInfo.aggregatePaginate(aggregate, options);

            return allBookings;
        } catch (e) {
            throw (e);
        }
    },


    getUserBookings: async (req) => {
        try {
            let currentDate = new Date();

            let aggregate = cardBookingInfo.aggregate([
                { $match: { "user_id": mongoose.Types.ObjectId(req.user._id), "card_sending_date": { $lt: currentDate }, "status": { $in: ["Paid", "Pending"] }, "isDeleted": false } },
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
                            },
                            {
                                $project: {
                                    template_id: "$template_id",
                                    upload_your_own_id: "$upload_your_own_id",
                                    isDeleted: "$isDeleted",
                                }
                            }
                        ],
                        as: "card_envelope_data"
                    }
                },
                { $unwind: { path: "$card_envelope_data", preserveNullAndEmptyArrays: true } },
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
                            },
                            {
                                $project: {
                                    event_name: "$event_name",
                                    event_date: "$event_date",
                                    event_time: "$event_time",
                                    event_timezone: "$event_timezone",
                                    event_location: "$event_location",
                                    isDeleted: "$isDeleted",
                                }
                            }
                        ],
                        as: "card_envelope_event_data"
                    }
                },
                { $unwind: { path: "$card_envelope_event_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "multiple_card_envelopes",
                        let: { multipleCardEnvelopeId: "$multiple_card_envelope_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$multipleCardEnvelopeId"] },
                                            { $eq: ["$isDeleted", false] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    template_id: "$template_id",
                                    upload_your_own_id: "$upload_your_own_id",
                                    isDeleted: "$isDeleted",
                                }
                            }
                        ],
                        as: "multiple_card_envelope_data"
                    }
                },
                { $unwind: { path: "$multiple_card_envelope_data", preserveNullAndEmptyArrays: true } },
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
                        from: "template_managements",
                        let: { templateId: "$multiple_card_envelope_data.template_id" },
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
                        as: "multiple_template_data"
                    }
                },
                { $unwind: { path: "$multiple_template_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "upload_your_owns",
                        let: { uploadYourOwnId: "$card_envelope_data.upload_your_own_id" },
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
                                    upload_type: "$upload_type",
                                    file: "$file",
                                    file_style: "$file_style",
                                    isDeleted: "$isDeleted",
                                }
                            }
                        ],
                        as: "upload_your_own_data"
                    }
                },
                { $unwind: { path: "$upload_your_own_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "upload_your_owns",
                        let: { uploadYourOwnId: "$multiple_card_envelope_data.upload_your_own_id" },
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
                                    upload_type: "$upload_type",
                                    file: "$file",
                                    file_style: "$file_style",
                                    isDeleted: "$isDeleted",
                                }
                            }
                        ],
                        as: "multiple_upload_your_own_data"
                    }
                },
                { $unwind: { path: "$multiple_upload_your_own_data", preserveNullAndEmptyArrays: true } },
                {
                    $project: {
                        card_envelope_id: "$card_envelope_data._id",
                        multiple_card_envelope_id: "$multiple_card_envelope_data._id",

                        template_id: "$template_data._id",
                        template_type: "$template_data.type",
                        template_title: "$template_data.title",
                        template_file: "$template_data.file",
                        template_upload_type: "$template_data.upload_type",
                        template_thumbnail: "$template_data.thumbnail_image",
                        template_description: "$template_data.description",

                        multiple_template_id: "$multiple_template_data._id",
                        multiple_template_type: "$multiple_template_data.type",
                        multiple_template_title: "$multiple_template_data.title",
                        multiple_template_file: "$multiple_template_data.file",
                        multiple_template_upload_type: "$multiple_template_data.upload_type",
                        multiple_template_thumbnail: "$multiple_template_data.thumbnail_image",
                        multiple_template_description: "$multiple_template_data.description",

                        your_own_upload_type: "$upload_your_own_data.upload_type",
                        your_own_file: "$upload_your_own_data.file",
                        your_own_file_style: "$upload_your_own_data.file_style",

                        multiple_your_own_upload_type: "$multiple_upload_your_own_data.upload_type",
                        multiple_your_own_file: "$multiple_upload_your_own_data.file",
                        multiple_your_own_file_style: "$multiple_upload_your_own_data.file_style",

                        template_slug: "$template_data.slug",
                        multiple_template_slug: "$multiple_template_data.slug",

                        event_name: "$card_envelope_event_data.event_name",

                        booking_date: "$createdAt",
                        sending_date: "$card_sending_date",
                        sending_type: "$sending_type",
                        isDeleted: "$isDeleted"

                    }
                },
                {
                    $sort: { "sending_date": -1 }
                }
            ]);

            let options = { page: req.query.page, limit: req.query.perpage };

            let allBookings = await cardBookingInfo.aggregatePaginate(aggregate, options);

            return allBookings;
        } catch (e) {
            throw (e);
        }
    }

};

module.exports = cardBookingRepository;