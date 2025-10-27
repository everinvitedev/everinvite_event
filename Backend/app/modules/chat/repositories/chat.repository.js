const mongoose = require('mongoose');
const chatInfo = require('chat/models/chat.model');
const perPage = config.other.pageLimit;


const chatRepository = {

    getById: async (id) => {
        try {
            let cms = await chatInfo.findById(id).lean().exec();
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
            let cms = await chatInfo.findOne(params).exec();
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
            let recordCount = await chatInfo.countDocuments(params);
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
            let datas = await chatInfo.distinct(field, params);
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
            let cms = await chatInfo.find(params).exec();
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
            let datas = await chatInfo.create(data);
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
            let cms = await chatInfo.findById(id);
            if (cms) {
                let cmsDelete = await chatInfo.deleteOne({ _id: id }).exec();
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
            let cms = await chatInfo.findByIdAndUpdate(id, data, { new: true });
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


    chatDetails: async (id) => {
        try {
            const aggregation = await chatInfo.aggregate([
                {
                    $match: {
                        $expr: {
                            $and: [
                                { $eq: ["$_id", mongoose.Types.ObjectId(id)] }
                            ]
                        }
                    }
                },
                {
                    $lookup: {
                        from: "users",
                        let: { user_id: "$sender_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ["$_id", "$$user_id"] }
                                        ]
                                    }
                                }
                            },
                            {
                                $project: {
                                    fullName: 1,
                                    profile_image: 1,

                                }
                            }
                        ],
                        as: "userDetails"
                    }
                },
                { $unwind: "$userDetails" }
            ]);

            if (aggregation == null || aggregation == undefined) {
                return []
            } else {
                return aggregation[0];
            }
        } catch (err) {
            throw err;
        }
    },


    getListOfChats: async (req, res) => {
        try {
            let room_id = req.body.chat_room_id;

            let aggregate = chatInfo.aggregate([
                {
                    $match: { 'chat_room_id': mongoose.Types.ObjectId(room_id), 'isDeleted': false }
                },
                {
                    $lookup: {
                        from: "users",
                        let: { userId: "$sender_id" },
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
                        as: "sender_data"
                    },
                },
                { $unwind: { path: "$sender_data", preserveNullAndEmptyArrays: true } },
                {
                    $lookup: {
                        from: "chat_rooms",
                        let: { roomId: "$chat_room_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ['$_id', "$$roomId"] },
                                            { $eq: ["$isDeleted", false] },
                                        ]
                                    }
                                }
                            },
                        ],
                        as: "room_data"
                    },
                },
                { $unwind: { path: "$room_data", preserveNullAndEmptyArrays: true } },
                {
                    $project: {
                        _id: '$_id',
                        sender_id: '$sender_data._id',
                        sender: { $concat: ['$sender_data.first_name', ' ', '$sender_data.last_name'] },
                        sender_image: "$sender_data.profile_image",
                        room_id: '$room_data._id',
                        message: '$message',
                        type: "$type",
                        files: "$files",
                        poll_title: "$poll_title",
                        poll_options: "$poll_options",
                        isDeleted: '$isDeleted',
                        createdAt: '$createdAt'
                    }
                },
                {
                    $sort: { "createdAt": -1 }
                }
            ]);

            var options = {
                page: req.body.page_no,
                limit: req.body.page_limit
            };

            let allRecord = await chatInfo.aggregatePaginate(aggregate, options);

            return allRecord;
        } catch (e) {
            throw e;
        }
    },


    updatePollResponse: async (chatRoomId, pollOptionId, userId) => {
        try {
            let updatedChat = await chatInfo.findOneAndUpdate(
                {
                    chat_room_id: chatRoomId,
                    "poll_options._id": pollOptionId,
                    isDeleted: false  
                },
                {
                    $push: { "poll_options.$.responded_users": userId }  
                },
                { new: true } 
            );

            if (!updatedChat) {
                return null;  
            }

            return updatedChat;  
        } catch (e) {
            throw e;  
        }
    },


    removePollResponse: async (chatRoomId, pollOptionId, userId) => {
        try {
            let updatedChat = await chatInfo.findOneAndUpdate(
                {
                    chat_room_id: chatRoomId,
                    "poll_options._id": pollOptionId,
                    isDeleted: false  
                },
                {
                    $pull: { "poll_options.$.responded_users": userId }  
                },
                { new: true } 
            );

            if (!updatedChat) {
                return null;  
            }

            return updatedChat;  
        } catch (e) {
            throw e;  
        }
    }


};

module.exports = chatRepository;