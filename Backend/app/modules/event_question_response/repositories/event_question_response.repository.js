const mongoose = require('mongoose');
const eventQuestionResponseModel = require('event_question_response/models/event_question_response.model');
const perPage = config.other.pageLimit;


const eventQuestionResponseRepository = {

    getById: async (id) => {
        try {
            let cms = await eventQuestionResponseModel.findById(id).lean().exec();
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
            let cms = await eventQuestionResponseModel.findOne(params).exec();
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
            let recordCount = await eventQuestionResponseModel.countDocuments(params);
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
            let datas = await eventQuestionResponseModel.distinct(field, params);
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
            let cms = await eventQuestionResponseModel.find(params).exec();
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
            let datas = await eventQuestionResponseModel.create(data);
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
            let datas = await eventQuestionResponseModel.insertMany(data);
            if (!datas || datas.length === 0) {
                return null;
            }
            return datas;
        } catch (e) {
            throw e;
        }
    },


    updateMany: async (data) => {
        try {
            const updatedResponses = await eventQuestionResponseModel.bulkWrite(
                data.map(item => ({
                    updateOne: {
                        filter: {
                            user_id: item.user_id,
                            card_envelope_event_id: item.card_envelope_event_id,
                            question_id: item.question_id,
                            isDeleted: false
                        },
                        update: {
                            $set: {
                                answer: item.answer ? item.answer.trim() : '',
                            },
                            $currentDate: { updatedAt: true }
                        },
                        upsert: true   // Insert the response if it doesn't exists
                    }
                }))
            );

            if (updatedResponses.modifiedCount > 0) {
                return updatedResponses;
            } else {
                return null;
            }
        } catch (error) {
            throw error;
        }
    },



    delete: async (id) => {
        try {
            let cms = await eventQuestionResponseModel.findById(id);
            if (cms) {
                let cmsDelete = await eventQuestionResponseModel.deleteOne({ _id: id }).exec();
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
            let cmsDelete = await eventQuestionResponseModel.deleteMany({ _id: { $in: ids } }).exec();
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
            let cms = await eventQuestionResponseModel.findByIdAndUpdate(id, data, { new: true });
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

module.exports = eventQuestionResponseRepository;