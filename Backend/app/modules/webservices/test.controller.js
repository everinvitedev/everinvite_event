const fs = require('fs');
const path = require('path');
const BoxSDK = require('box-node-sdk');

var sdk = new BoxSDK({
    clientID: '02kvem2v96623cli7eywok9vz2llokcx',
    clientSecret: 'd9mkb0Csxeoo4E7WKQIppBY6zsPthzQy'
});

const mongoose = require('mongoose');
const Logger = require(appRoot + '/helper/logger');
const logger = new Logger();
const RequestHandler = require(appRoot + '/helper/RequestHandler');
const requestHandler = new RequestHandler(logger);
const klaviyo = require('../../helper/klaviyo');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// var client = sdk.getBasicClient('DX7fhxw8QsNBmudLDSD1j5B5MFJpXxQN');

const client = sdk.getAppAuthClient('enterprise', '0');

class TestController {
    constructor() { }

    async testCode(req, res) {
        try {         

            // const parentFolderID = '0';
            // const folderName = 'Developer Folder';
            // let create_folder = await client.folders.create(parentFolderID, folderName);
            // let create_folder = await client.folders.update('254738139676', { name: 'New Folder Name' })

            // const filePath = path.join(__dirname, '../../../', 'public/uploads/', 'document.png');
            // const fileName = 'document.png';
            // const folderID = '254741415928';
            
            // const stream = fs.createReadStream(filePath);

            // let file_upload = await client.files.uploadFile(folderID, fileName, stream);


            // const folderItems = await client.folders.getItems(folderID, { fields: 'name,type,id' });

            const file_id = '1477355639843';
            // const file_data = await client.files.get(file_id, { fields: 'name,size,created_at,modified_at' })

            const download_link =  await client.files.getDownloadURL(file_id)
   

            return { status: 200, data: download_link, message: "Test message" }
        } catch (error) {
            console.log(error.message);
            return { status: 500, data: {}, message: error.message }
        }
    }

    async testSubId(req, res) {
        try {
            console.log('1');
            const subscriptions = await stripe.subscriptions.list({
                customer: 'cus_QNJ9piiePKql1n',
              });
              console.log('subscriptions', subscriptions);
              if (!_.isNull(subscriptions)) {
                return {status:200, data:subscriptions, message:"Date fetched"}
              } else {
                return {status:400, data:{}, message:"Something went wrong!"}
              }
        } catch (error) {
            return { status: 500, data: {}, message: error.message }
        }
    }
    async retriveSub(req, res) {
        try {
       
            const subscriptions = await stripe.subscriptions.retrieve('sub_1PxkBtJscoVktouPv8WA1CPs')
            console.log('subscriptions', subscriptions)
              if (!_.isNull(subscriptions) && subscriptions.id !=="") {
                return {status:200, data:subscriptions, message:"Date fetched"}
              } else {
                return {status:400, data:{}, message:"Something went wrong!"}
              }
        } catch (error) {
            return { status: 500, data: {}, message: error.message }
        }
    }
    async getUpcomingInvoice(req, res) {
        try {
            let proration_date = Math.floor(Date.now() / 1000);
            const subscription = await stripe.subscriptions.retrieve('sub_1PmtDpJscoVktouP2KC4UIjN')
            let items = [{
                id: subscription.items.data[0].id,
                // price: 'price_1PSzYhJscoVktouPBf0u80sp', // Switch to new price
                price: 'price_1PSzacJscoVktouP5mYKHCWe', // Switch to new price
              }];
              
              let invoice = await stripe.invoices.retrieveUpcoming({
                customer: 'cus_QeBYTBOgQzW19t',
                subscription: 'sub_1PmtDpJscoVktouP2KC4UIjN',
                subscription_items: items,
                subscription_proration_date: proration_date,
              });
            
              if (!_.isNull(invoice)) {
                return {status:200, data:invoice, message:"Invoice fetched"}
              } else {
                return {status:400, data:{}, message:"Something went wrong!"}
              }
        } catch (error) {
            return { status: 500, data: {}, message: error.message }
        }
    }

    async createKlaviyoEvent(req, res) {
        try {
      
            //check if already enquired
            let params =  {
                name:"60 Day Reminder",
                email:"sarah.mason@klaviyo-demo.com"
            }
            let klaviyoEvent = await klaviyo.createEvent(params);
            console.log('klaviyoEvent =============== ', klaviyoEvent);
            if (_.isNull(klaviyoEvent)) {
                return requestHandler.throwError(400, 'Bad Request', 'No events created')();
            } else {
                return requestHandler.sendSuccess(res, "Event created successfully.")(klaviyoEvent);
            }
        } catch (err) {
            console.log(err)
            return requestHandler.sendError(req, res, err);
        }
    }

    async getAllEvents(req, res) {
        try {
      
            //check if already enquired
            let klaviyoEvent = await klaviyo.getEvents();
            console.log('klaviyoEvent =============== ', klaviyoEvent);
            if (_.isNull(klaviyoEvent)) {
                return requestHandler.throwError(400, 'Bad Request', 'No events created')();
            } else {
                return requestHandler.sendSuccess(res, "Event created successfully.")(klaviyoEvent);
            }
        } catch (err) {
            console.log(err)
            return requestHandler.sendError(req, res, err);
        }
    }

    async getFlow(req, res) {
        try {
      
            //check if already enquired
            let klaviyoData = await klaviyo.createEvent();
            // let klaviyoData = await klaviyo.getAFlow();
            console.log('klaviyoData =============== ', klaviyoData);
            if (_.isNull(klaviyoData)) {
                return requestHandler.throwError(400, 'Bad Request', 'No flow found')();
            } else {
                return requestHandler.sendSuccess(res, "Flow fetched successfully.")();
            }
        } catch (err) {
            console.log(err)
            return requestHandler.sendError(req, res, err);
        }
    }

    async deleteKlaviyoAccount(req, res) {
        try {
      
            //check if already enquired
            let params = {
                klaviyo_id: '01J1CR2BQFNM9FXDFSY7F9T21W',
                email: 'harry@yopmail.com'
            };
            console.log('ppppppppppppppppppppp',params);
            let klaviyoData = await klaviyo.deleteAccount(params);
            // let klaviyoData = await klaviyo.getAFlow();
            console.log('klaviyoData =============== ', klaviyoData);
            if (_.isNull(klaviyoData)) {
                return requestHandler.throwError(400, 'Bad Request', 'No flow found')();
            } else {
                return requestHandler.sendSuccess(res, "Account deleted successfully.")();
            }
        } catch (err) {
            console.log('error!!!!', err)
            return requestHandler.sendError(req, res, err);
        }
    }


}
module.exports = new TestController();