
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const otp = require('otp-generator');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const usercontactRepo = require("../user_contact/repositories/user_contact.repository");
const groupRepo = require('../group_contact/repositories/group.repository');
const groupcontactRepo = require('../group_contact/repositories/group_contact.repository');
const e = require('connect-flash');
const utils = require("../../helper/utils");
const { v4: uuidv4 } = require('uuid');
const slug = require('slugify');

class UserContactController {
    constructor() { }

    /* @Method: User Contact
    // @Description: user contact  insert
    */
    async create(req, res) {
        try {

            if (_.has(req.body, "contact_id") && req.body.contact_id !== null && req.body.contact_id !== "") {
                let contact = await usercontactRepo.getById(mongoose.Types.ObjectId(req.body.contact_id));
                if (contact && contact._id) {
                    let updateContact = await usercontactRepo.updateById(req.body, contact._id);
                    if (updateContact) {
                        return requestHandler.sendSuccess(res, "Contact updated successfully")(updateContact);
                    } else {
                        return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to update contact at this moment. Please try again later." });
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops! No contact found. Please provide correct id." });
                }
            } else {
                const processedData = req.body.contacts_arr.map(item => {
                    item.user_id = mongoose.Types.ObjectId(req.user._id);
                    item.fullName = item.fullName ? item.fullName.trim() : '';
                    item.phone = item.phone ? item.phone.trim() : '';
                    item.email = item.email ? item.email.trim() : '';

                    return item;
                });

                let savedResponses = await usercontactRepo.saveMany(processedData);
                if (savedResponses && savedResponses.length > 0) {
                    return requestHandler.sendSuccess(res, "Contacts added successfully")(savedResponses);
                } else {
                    return requestHandler.sendError(req, res, { status: 400, message: "Oops! Unable to add contact at this moment. Please try again later." });
                }
            }
        } catch (error) {
            console.log("error------->", error)
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')();
        }

    }

    async creategroupContact(req, res) {
        try {
            // if (!req.body.id) {
            if (!req.body?.name || req.body.name.trim() === '') {
                return requestHandler.sendError(req, res, { status: 409, message: "Group Name is required" });
            }
            if (!req.body?.contact || !Array.isArray(req.body.contact) || req.body.contact.length === 0) {
                return requestHandler.sendError(req, res, { status: 409, message: "Contact must be a non-empty array" });
            }
            // }

            if (req.body.id) {
                let isGroupExists = await groupRepo.getByField({
                    _id: req.body.id,
                    isDeleted: false,
                    status: "Active",
                });

                if (_.isEmpty(isGroupExists)) {
                    return requestHandler.sendError(req, res, { status: 409, message: "Not Found', 'Group not found" });
                }
                let isGroupContactExists = await groupcontactRepo.getAllByField({
                    isDeleted: false,
                    status: "Active",
                    group_id: req.body.id,
                    contact: { $in: req.body.contact },
                });

                let getallContacts = await usercontactRepo.getAllByField({
                    isDeleted: false,
                    status: "Active",
                    _id: { $in: req.body.contact },
                });
                if (!_.isEmpty(isGroupContactExists)) {
                    const existingContactIds = isGroupContactExists.map(contact => contact.contact.toString());
                    const existingContactNames = getallContacts
                        .filter(contact => existingContactIds.includes(contact._id.toString()))
                        .map(contact => contact.fullName)
                        .join(", ");

                    return requestHandler.sendError(req, res, {
                        status: 409,
                        message: `${existingContactNames} already exist(s) in the group.`,
                    });
                }

                let contactArr = [];
                for (let index = 0; index < req.body.contact.length; index++) {
                    const element = req.body.contact[index];
                    let contactData = {
                        user_id: req.user._id,
                        group_id: req.body.id,
                        contact: element,
                    };
                    contactArr.push(contactData);
                }
                let saveGroupContact = await groupcontactRepo.saveMany(contactArr);
                return requestHandler.sendSuccess(res, "Group contacts updated successfully")(saveGroupContact);
            } else {

                let isGroupExists = await groupRepo.getByField({
                    isDeleted: false,
                    status: "Active",
                    name: req.body.name,
                });

                if (!_.isEmpty(isGroupExists)) {
                    return requestHandler.sendError(req, res, { status: 409, message: "Group with the same name already exists!" });
                }
                const groupData = {
                    user_id: req.body.user_id,
                    name: req.body.name
                };

                let saveGroup = await groupRepo.save(groupData);
                if (!_.isEmpty(saveGroup)) {
                    let contactArr = [];
                    for (let index = 0; index < req.body.contact.length; index++) {
                        const element = req.body.contact[index];
                        let contactData = {
                            user_id: req.user._id,
                            group_id: saveGroup._id,
                            contact: element
                        };
                        contactArr.push(contactData);
                    }
                    let saveGroupcontact = await groupcontactRepo.saveMany(contactArr);
                    return requestHandler.sendSuccess(res, "Group created successfully")(saveGroup);
                } else {
                    return requestHandler.sendError(req, res, { status: 409, message: "Failed to create group" });
                }
            }
        } catch (error) {
            console.log("error------->", error);
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')();
        }
    }

    async list(req, res) {
        try {
            if (req.query?.group_id && req.query.group_id !== 'all') {
                if (!mongoose.Types.ObjectId.isValid(req.query.group_id)) {
                    return requestHandler.throwError(400, 'Bad Request', 'Please enter a valid group ID')(res);
                }
                let contactList = await groupRepo.getAllGroupCategoryList(req, res);

                if (!_.isEmpty(contactList)) {
                    return requestHandler.sendSuccess(res, "Contact list fetched successfully")(contactList);
                } else {
                    return requestHandler.throwError(400, 'Bad Request', 'No data found')(res);
                }
            } else {
                let contactList = await usercontactRepo.getAllUserContactList(req, res);

                if (!_.isEmpty(contactList)) {
                    return requestHandler.sendSuccess(res, "Contact list fetched successfully")(contactList);
                } else {
                    return requestHandler.throwError(400, 'Bad Request', 'No data found')(res);
                }

            }

        } catch (error) {
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }

    }

    async grouplist(req, res) {
        try {
            let allgroupList = await groupRepo.getAllGroupList(req, res);
            if (!_.isEmpty(allgroupList)) {
                return requestHandler.sendSuccess(res, "Group list fetched  successfully")(allgroupList);
            } else {
                return requestHandler.throwError(400, 'Bad Request', 'No data found')(res);
            }

        } catch (error) {
            console.log("error------->", error)
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    }


    async delete(req, res) {
        try {
            if (!Array.isArray(req.body.ids)) {
                return requestHandler.sendError(req, res, { status: 409, message: "Payload must be an array of IDs" });
            }
            if (req.body.group_id && req.body.ids) {
                const contactIds = req.body.ids.map(id => mongoose.Types.ObjectId(id));

                let groupContacts = await groupcontactRepo.getAllByField({
                    isDeleted: false,
                    status: "Active",
                    group_id: req.body.group_id,
                    contact: { $in: contactIds }
                });
                if (_.isEmpty(groupContacts)) {
                    return requestHandler.sendError(req, res, { status: 409, message: "Contacts do not exist in the specified group" });
                }
                const groupContactIds = groupContacts.map(contact => contact._id);

                let deleteGroupContacts = await groupcontactRepo.deleteMany(groupContactIds);

                if (deleteGroupContacts) {
                    let memberExists = await groupcontactRepo.getAllByField({ 'group_id': req.body.group_id, 'status': "Active", 'isDeleted': false });
                    if (_.isEmpty(memberExists)) {
                        let deleteGrp = await groupRepo.delete(mongoose.Types.ObjectId(req.body.group_id));

                        return requestHandler.sendSuccess(res, "Contacts removed and group has been deleted successfully")();
                    } else {
                        return requestHandler.sendSuccess(res, "Contacts removed from the group successfully")();
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 409, message: "Failed to delete contacts from the group" });
                }
            } else {
                let getUserContact = await usercontactRepo.getAllByField({ _id: req.body.ids });

                if (!_.isEmpty(getUserContact)) {
                    let deleteUserContact = await usercontactRepo.deleteMany(req.body.ids);

                    if (!_.isEmpty(deleteUserContact)) {
                        let arrIds = [];
                        for (const element of getUserContact) {
                            let getGroupContact = await groupcontactRepo.getAllByField({
                                isDeleted: false,
                                status: "Active",
                                contact: element._id
                            });
                            getGroupContact.forEach(groupContact => {
                                arrIds.push(groupContact._id);
                            });
                        }
                        await groupcontactRepo.deleteMany(arrIds);

                        return requestHandler.sendSuccess(res, "Contacts removed successfully")();

                    } else {
                        return requestHandler.sendError(req, res, { status: 409, message: "No user contacts to delete'" });
                    }
                } else {
                    return requestHandler.sendError(req, res, { status: 409, message: "Contact does not exist" });

                }
            }
        } catch (error) {
            console.log("error------->", error);
            return requestHandler.throwError(500, 'Server Error', 'An unexpected error occurred')(res);
        }
    }

};

module.exports = new UserContactController();
