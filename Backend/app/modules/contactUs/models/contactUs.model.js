const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongooseAggregatePaginate = require('mongoose-aggregate-paginate');

const contactUsSchema = new Schema ({
    firstName: {
        type: String,
        default:""
       
    },
    lastName: {
        type: String,
        default:""
    },
    fullName: {
        type: String,
        default:""
    },
    email: {
        type: String,
        default:""
    },
    phone: {
        type: String,
        default:""
    },
    subject: {
        type: String,
        default:""
    },
    message: {
        type: String,
        default:""
    },
    reply: {
        type: String,
        default:""
    },
    isDeleted: {
        type: Boolean,
        default: false,
        enum: [true, false]
    },
    seen: {
        type: Boolean,
        default: false,
        enum: [true, false]
    },
    status: {
        type: String,
        default: 'Active',
        enum: ['Active', 'Inactive']
    }
}, {
    timestamps: true,
    versionKey: false
});

contactUsSchema.plugin(mongooseAggregatePaginate);

module.exports = new mongoose.model('contact-us', contactUsSchema);
