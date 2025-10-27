
const moment = require('moment');
const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const userContactRepo = require('../user_contact/repositories/user_contact.repository');
const fs = require('fs');
const { validationResult } = require('express-validator');
const e = require('connect-flash');
const utils = require("../../helper/utils");
const slugify = require('slugify');
const crypto = require('crypto');
const csv = require('csv-parser');
const path = require('path')



class CsvController {
    constructor() { }


    /* @Method: signup
    // @Description: user signup
    */
    // async insertCsv(req, res) {
    //     try {
    //         let csvarray = [];

    //         if (_.has(req, 'files') && req.files.length > 0) {
    //             for (let i = 0; i < req.files.length; i++) {
    //                 const file = req.files[i];
    //                 if (file.fieldname === 'file' && file.mimetype === 'text/csv') {
    //                     fs.createReadStream(file.path)
    //                         .pipe(csv())
    //                         .on('data', (csvrow) => {
    //                             const sanitizedRow = {};
    //                             for (const key in csvrow) {
    //                                 if (csvrow.hasOwnProperty(key)) {
    //                                     sanitizedRow[key.trim()] = csvrow[key].trim();
    //                                 }
    //                             }

    //                             csvarray.push(sanitizedRow);
    //                         })
    //                         .on('end', async () => {
    //                             let dataArr = [];
    //                             for (let index = 0; index < csvarray.length; index++) {
    //                                 const csvrow = csvarray[index];
    //                                 if (csvrow.Email?.trim() && csvrow.FullName?.trim() && csvrow.Phone?.trim()) {
    //                                     // Create a new object for each row
    //                                     const nameParts = csvrow.FullName.trim().split(' ');
    //                                     const firstName = nameParts.shift(); 
    //                                     const lastName = nameParts.join(' '); 

    //                                     // Generate slug from FullName
    //                                     const slug = slugify(csvrow.FullName.trim(), { lower: true });
    //                                     let contactData = {
    //                                         first_name:firstName,
    //                                         last_name:lastName,
    //                                         fullName: csvrow.FullName.trim(),
    //                                         email: csvrow.Email.trim().toLowerCase(),
    //                                         phone: `+${csvrow.Phone.trim()}`,
    //                                         user_id: req.user._id,
    //                                         slug:slug
    //                                     };

    //                                     dataArr.push(contactData);
    //                                 }
    //                             }
    //                             let isEmailExists = await userContactRepo.getAllByField({ isDeleted: false, status: "Active" });
    //                             let existingEmails = isEmailExists.map(contact => contact.email.toLowerCase());

    //                             let uniqueDataArr = dataArr.filter(contact => !existingEmails.includes(contact.email));
    //                             let duplicateEmails = dataArr.filter(contact => existingEmails.includes(contact.email)).map(contact => contact.email);

    //                             if (duplicateEmails.length > 0) {
    //                                 return requestHandler.throwError(400, 'Bad Request', `Duplicate entries found for emails: ${duplicateEmails.join(', ')}`)(res);
    //                             }

    //                             if (uniqueDataArr.length > 0) {
    //                                 let saveData = await userContactRepo.saveMany(uniqueDataArr);
    //                                 if (!_.isEmpty(saveData)) {
    //                                     return requestHandler.sendSuccess(res, "CSV processed successfully")(saveData);
    //                                 } else {
    //                                     return requestHandler.throwError(400, 'Bad Request', 'Oops! No data found')(res);
    //                                 }
    //                             } else {
    //                                 return requestHandler.throwError(400, 'Bad Request', 'No new contacts to save')(res);
    //                             }
    //                         })
    //                         .on('error', (error) => {
    //                             console.error(error);
    //                             return requestHandler.throwError(500, 'Server Error', 'Error reading the CSV file')(error);
    //                         });
    //                 } else {
    //                     return res.status(400).json({ message: 'Please upload a valid CSV file' });
    //                 }
    //             }
    //         } else {
    //             return res.status(400).json({ message: 'No file uploaded' });
    //         }
    //     } catch (error) {
    //         console.error('Error processing CSV upload:', error);
    //         return requestHandler.throwError(500, 'Server Error', 'Error reading the CSV file')(error);
    //     }
    // }
    async insertJson(req, res) {
        try {
            const jsonData = req.body; // Assuming the data comes in the request body

            if (!jsonData || !Array.isArray(jsonData) || jsonData.length === 0) {
                return res.status(400).json({ message: 'Invalid or empty JSON data' });
            }

            // Sanitize and prepare the data
            let dataArr = [];
            for (let i = 0; i < jsonData.length; i++) {
                const row = jsonData[i];

                if (row.email?.trim() && row.name?.trim() && row.number?.trim()) {
                    const nameParts = row.name.trim().split(' ');
                    const firstName = nameParts.shift();
                    const lastName = nameParts.join(' ');

                    const slug = slugify(row.name.trim(), { lower: true });
                    let contactData = {
                        first_name: firstName,
                        last_name: lastName,
                        fullName: row.name.trim(),
                        email: row.email.trim().toLowerCase(),
                        phone: `+${row.number.trim()}`,
                        user_id: req.user._id,
                        slug: slug
                    };

                    dataArr.push(contactData);
                }
            }

            // let isEmailExists = await userContactRepo.getAllByField({ isDeleted: false, status: "Active" });
            // let existingEmails = isEmailExists.map(contact => contact.email.toLowerCase());

            // let uniqueDataArr = dataArr.filter(contact => !existingEmails.includes(contact.email));
            // let duplicateEmails = dataArr.filter(contact => existingEmails.includes(contact.email)).map(contact => contact.email);

            // if (duplicateEmails.length > 0) {
            //     return requestHandler.sendError(req, res, {
            //         status: 409,
            //         message: `Duplicate entries found for emails: ${duplicateEmails.join(', ')}`
            //     });
                
            // }

            // if (uniqueDataArr.length > 0) {
                let saveData = await userContactRepo.saveMany(dataArr);
                if (!_.isEmpty(saveData)) {
                    return requestHandler.sendSuccess(res, "Data  processed successfully")(saveData);
                } else {
                    return requestHandler.sendError(req, res, { status: 409, message: "Oops! No data found" });
                }
            // } else {
            //     return requestHandler.sendError(req, res, { status: 409, message: "No new contacts to save" });
            // }
        } catch (error) {
            console.error('Error processing JSON data upload:', error);
            return requestHandler.throwError(500, 'Server Error', 'Error processing JSON data')(error);
        }
    }


};

module.exports = new CsvController();
