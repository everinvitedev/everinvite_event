const mongoose = require('mongoose');
const multipleEnvelopeStickerModel = require('card/models/multiple_envelope_sticker.model');
const perPage = config.other.pageLimit;


const multipleCardEnvelopeRepository = {

    getById: async (id) => {
        try {
            let cms = await multipleEnvelopeStickerModel.findById(id).lean().exec();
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
            let cms = await multipleEnvelopeStickerModel.findOne(params).exec();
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
            let recordCount = await multipleEnvelopeStickerModel.countDocuments(params);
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
            let datas = await multipleEnvelopeStickerModel.distinct(field, params);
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
            let cms = await multipleEnvelopeStickerModel.find(params).exec();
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
            let datas = await multipleEnvelopeStickerModel.create(data);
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
            let datas = await multipleEnvelopeStickerModel.insertMany(data);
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
            let cms = await multipleEnvelopeStickerModel.findById(id);
            if (cms) {
                let cmsDelete = await multipleEnvelopeStickerModel.deleteOne({ _id: id }).exec();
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

            let records = await multipleEnvelopeStickerModel.find({ _id: { $in: ids } });
            if (records.length === 0) {
                return null;
            }

            let deleteResult = await multipleEnvelopeStickerModel.deleteMany({ _id: { $in: ids } }).exec();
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
            let cms = await multipleEnvelopeStickerModel.findByIdAndUpdate(id, data, { new: true });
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

            const result = await multipleEnvelopeStickerModel.bulkWrite(bulkOps);
            return result;
        } catch (e) {
            throw e;
        }
    },

    updateByField: async (field, fieldValue, data) => {
        //todo: update by field
    },

};

module.exports = multipleCardEnvelopeRepository;