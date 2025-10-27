const mongoose = require('mongoose');
const multipleCardBackgroundModel = require('card/models/multiple_card_background.model');
const perPage = config.other.pageLimit;


const multipleCardBackgroundRepository = {

    getById: async (id) => {
        try {
            let cms = await multipleCardBackgroundModel.findById(id).lean().exec();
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
            let cms = await multipleCardBackgroundModel.findOne(params).exec();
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
            let recordCount = await multipleCardBackgroundModel.countDocuments(params);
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
            let datas = await multipleCardBackgroundModel.distinct(field, params);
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
            let cms = await multipleCardBackgroundModel.find(params).exec();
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
            let datas = await multipleCardBackgroundModel.create(data);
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
            let datas = await multipleCardBackgroundModel.insertMany(data);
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
            let cms = await multipleCardBackgroundModel.findById(id);
            if (cms) {
                let cmsDelete = await multipleCardBackgroundModel.deleteOne({ _id: id }).exec();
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
            let cmsDelete = await multipleCardBackgroundModel.deleteMany({ _id: { $in: ids } }).exec();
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
            let cms = await multipleCardBackgroundModel.findByIdAndUpdate(id, data, { new: true });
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

module.exports = multipleCardBackgroundRepository;