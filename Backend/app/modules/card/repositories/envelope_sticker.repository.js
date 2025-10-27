const mongoose = require('mongoose');
const envelopeStickerModel = require('card/models/envelope_sticker.model');
const perPage = config.other.pageLimit;


const cardEnvelopeRepository = {

    getById: async (id) => {
        try {
            let cms = await envelopeStickerModel.findById(id).lean().exec();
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
            let cms = await envelopeStickerModel.findOne(params).exec();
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
            let recordCount = await envelopeStickerModel.countDocuments(params);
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
            let datas = await envelopeStickerModel.distinct(field, params);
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
            let cms = await envelopeStickerModel.find(params).exec();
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
            let datas = await envelopeStickerModel.create(data);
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
            let datas = await envelopeStickerModel.insertMany(data);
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
            let cms = await envelopeStickerModel.findById(id);
            if (cms) {
                let cmsDelete = await envelopeStickerModel.deleteOne({ _id: id }).exec();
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
            if (!Array.isArray(ids) || ids.length === 0) {
                throw new Error("Invalid or empty IDs array provided.");
            }

            let records = await envelopeStickerModel.find({ _id: { $in: ids } });
            if (records.length === 0) {
                return null;
            }

            let deleteResult = await envelopeStickerModel.deleteMany({ _id: { $in: ids } }).exec();
            if (deleteResult.deletedCount === 0) {
                return null;
            }

            return deleteResult;
        } catch (e) {
            throw e;
        }
    },

    deleteByField: async (field, fieldValue) => {
        //todo: Implement delete by field
    },


    updateById: async (data, id) => {
        try {
            let cms = await envelopeStickerModel.findByIdAndUpdate(id, data, { new: true });
            if (!cms) {
                return null;
            }
            return cms;
        } catch (e) {
            throw e;
        }
    },

    updateMany: async (data) => {
        try {
            const bulkOps = data.map(feature => ({
                updateOne: {
                    filter: {
                        '_id': feature._id,
                        // feature_name: feature.feature_name,
                    },
                    update: {
                        $set: { 'sticker_id': feature.sticker_id, 'sticker_position': feature.sticker_position },
                    },
                    upsert: true,
                }
            }));

            const result = await envelopeStickerModel.bulkWrite(bulkOps);
            return result;
        } catch (e) {
            throw e;
        }
    },

    updateByField: async (field, fieldValue, data) => {
        //todo: update by field
    },

};

module.exports = cardEnvelopeRepository;