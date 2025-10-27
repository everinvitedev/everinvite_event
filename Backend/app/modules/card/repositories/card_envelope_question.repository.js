const mongoose = require('mongoose');
const cardEnvelopeQuestionModel = require('card/models/card_envelope_question.model');
const perPage = config.other.pageLimit;


const cardEnvelopeQuestionRepository = {

    getById: async (id) => {
        try {
            let cms = await cardEnvelopeQuestionModel.findById(id).lean().exec();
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
            let cms = await cardEnvelopeQuestionModel.findOne(params).exec();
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
            let recordCount = await cardEnvelopeQuestionModel.countDocuments(params);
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
            let datas = await cardEnvelopeQuestionModel.distinct(field, params);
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
            let cms = await cardEnvelopeQuestionModel.find(params).exec();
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
            let datas = await cardEnvelopeQuestionModel.create(data);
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
            let datas = await cardEnvelopeQuestionModel.insertMany(data);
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
            let cms = await cardEnvelopeQuestionModel.findById(id);
            if (cms) {
                let cmsDelete = await cardEnvelopeQuestionModel.deleteOne({ _id: id }).exec();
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
            let cmsDelete = await cardEnvelopeQuestionModel.deleteMany({ _id: { $in: ids } }).exec();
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
            let cms = await cardEnvelopeQuestionModel.findByIdAndUpdate(id, data, { new: true });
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

module.exports = cardEnvelopeQuestionRepository;