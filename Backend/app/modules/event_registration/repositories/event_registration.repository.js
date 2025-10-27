const mongoose = require('mongoose');
const eventRegistrationRepo = require('event_registration/models/event_registration.model');
const perPage = config.other.pageLimit;

const eventRegistrationRepository = {

    save: async (data) => {
        try {
            let datas = await eventRegistrationRepo.create(data);
            if (!datas) {
                return null;
            }
            return datas;
        } catch (e) {
            throw e;
        }
    },
    getById: async (id) => {
        try {
            let cms = await eventRegistrationRepo.findById(id).lean().exec();
            if (!cms) {
                return null;
            }
            return cms;
        } catch (e) {
            throw e;
        }
    },
    getByUserId: async (userId) => {
        try {
            const events = await eventRegistrationRepo.find({ user_id: userId }).lean().exec();
            if (events) {
                return events;
            }
        } catch (e) {
            throw e;
        }
    },

}

module.exports = eventRegistrationRepository;