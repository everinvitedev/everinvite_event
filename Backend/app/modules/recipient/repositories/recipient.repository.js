const mongoose = require('mongoose');
const recipientInfo = require('recipient/models/recipient.model');
const perPage = config.other.pageLimit;


const recipientRepository = {

    getById: async (id) => {
        try {
            let cms = await recipientInfo.findById(id).lean().exec();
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
            let cms = await recipientInfo.findOne(params).exec();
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
            let recordCount = await recipientInfo.countDocuments(params);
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
            let datas = await recipientInfo.distinct(field, params);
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
            let cms = await recipientInfo.find(params).exec();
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
            let datas = await recipientInfo.create(data);
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            throw e;
        }
    },

    saveMany: async (data, cardEnvelopeId) => {
        try {
            const emails = data.map(item => item.email);
    
            const existingRecipients = await recipientInfo.find({
                $or: [
                    {
                        $and: [
                            { email: { $in: emails } },
                            { $or: [{ card_envelope_id: cardEnvelopeId }, { multiple_card_envelope_id: cardEnvelopeId }] }
                        ]
                    }
                ]
            });
    
            const existingEmails = existingRecipients.map(recipient => recipient.email);

            const filteredData = data.filter(item =>
                !existingEmails.includes(item.email)
            );
    
            if (filteredData.length > 0) {
                let savedRecipients = await recipientInfo.insertMany(filteredData);
                return savedRecipients;
            } else {
                return null;  
            }
        } catch (e) {
            throw e;  
        }
    },
    



    delete: async (id) => {
        try {
            let cms = await recipientInfo.findById(id);
            if (cms) {
                let cmsDelete = await recipientInfo.deleteOne({ _id: id }).exec();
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
            let cms = await recipientInfo.findByIdAndUpdate(id, data, { new: true });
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
            const updateOperations = data.map(item => ({
                updateOne: {
                    filter: { _id: item._id },
                    update: {
                        $set: {
                            type: item.type,
                            message: item.message,
                            text: item.text,
                            text_color: item.text_color
                        }
                    },
                    upsert: false,
                }
            }));

            const result = await recipientInfo.bulkWrite(updateOperations);

            if (result.modifiedCount === 0) {
                return null;
            }

            return result;
        } catch (e) {
            throw e;
        }
    },

    updateByField: async (field, fieldValue, data) => {
        //todo: update by field
    },

};

module.exports = recipientRepository;