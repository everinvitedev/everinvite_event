const express = require('express');
const routeLabel = require('route-label');
const router = express.Router();
const namedRouter = routeLabel(router);
const templateController = require("../../modules/webservices/card-template.controller");
const multer = require('multer');
const fs = require('fs');
const { authenticate } = require('passport');

const Storage = multer.diskStorage({
    destination: (req, file, callback) => {
        if (!fs.existsSync("./public/uploads/card_template")) {
            fs.mkdirSync("./public/uploads/card_template");
        }
        callback(null, "./public/uploads/card_template");

    },
    filename: (req, file, callback) => {
        callback(null, Date.now() + "@" + file.originalname);
    }
});

const uploadFile = multer({
    storage: Storage
});

const request_param = multer();





/**
* @swagger
* /card-template/list:
*   post:
*     summary: Card Template List
*     tags:
*       - Card Template
*     security:
*       - Token: []
*     produces:
*       - application/json
*     parameters:
*       - in: body
*         name: body
*         description: Filter options for fetching card templates.
*         schema:
*           type: object
*           properties:
*             page:
*               type: integer
*               description: Page number.
*               example: 1
*             perpage:
*               type: integer
*               description: Number of categories to retrieve per page.
*               example: 10
*             sub_category:
*               type: string
*               description: The ID of the subcategory to filter by.
*             category:
*               type: string
*               description: The ID of the category to filter by.
*             type:
*               type: string
*               description: The type of card to filter by.
*             sortby:
*               type: string
*               description: The sort by of card to filter by.
*             brands:
*               type: string
*               description: A string of brand IDs to filter by.
*             colors:
*               type: string
*               description: A string of color IDs to filter by.
*             themes:
*               type: string
*               description: A string of theme IDs to filter by.
*             show_only_id:
*               type: string
*               description: A string of show only IDs to filter by.
*             license:
*               type: string
*               description: A string of license IDs to filter by.
*     responses:
*       200:
*         description: Card templates retrieved successfully.
*       400:
*         description: Bad Request
*       500:
*         description: Server Error
*/

namedRouter.post('api.card-template.list', '/card-template/list', request_param.any(), templateController.list);

/**
* @swagger
* /card-template/list/search:
*   get:
*     summary: Card Template List Search
*     tags:
*       - Card Template
*     security:
*       - Token: []
*     produces:
*       - application/json
*     parameters:
*       - in: query
*         name: search
*         description: Search using category name ,sub category name and card type and card title.
*         required: true
*         schema:
*           type: string
*     responses:
*       200:
*         description: Card templates list ferched  successfully.
*       400:
*         description: Bad Request
*       500:
*         description: Server Error
*/
namedRouter.get('api.card-template.list.search', '/card-template/list/search', request_param.any(), templateController.keywordsearchList);

/**
* @swagger
* /card-template/feature/list:
*   post:
*     summary: Featured List
*     tags:
*       - Card Template
*     security:
*       - Token: []
*     produces:
*       - application/json
*     parameters:
*       - in: body
*         name: body
*         description: Filter options for fetching card templates.
*         schema:
*           type: object
*           properties:
*             page:
*               type: integer
*               description: Page number.
*               example: 1
*             perpage:
*               type: integer
*               description: Number of categories to retrieve per page.
*               example: 10
*     responses:
*       200:
*         description: Featured list fetched successfully.
*       400:
*         description: Bad Request
*       500:
*         description: Server Error
*/
namedRouter.get('api.card-template.feature.list', '/card-template/feature/list', request_param.any(), templateController.featurelist);




/**
* @swagger
* /card-template/details:
*   get:
*     summary: Card Template Details
*     tags:
*       - Card Template
*     security:
*       - Token: []
*     produces:
*       - application/json
*     parameters:
*       - in: query
*         name: id
*         description: Slug for fetching card template details.
*         required: true
*         schema:
*           type: string
*     responses:
*       200:
*         description: Card Template details fetched successfully.
*       400:
*         description: Bad Request (Slug is required or no data found).
*       500:
*         description: Server Error
*/

namedRouter.get('api.card-template.details', '/card-template/details', request_param.any(), templateController.details);




/**
* @swagger
* /card-template/seo/details:
*   get:
*     summary: Card Template Details
*     tags:
*       - Card Template
*     produces:
*       - application/json
*     parameters:
*       - in: query
*         name: card_envelope_id
*         description: Card Envelope Id.
*         required: true
*         schema:
*           type: string
*     responses:
*       200:
*         description: Card Template seo fetched successfully.
*       400:
*         description: Bad Request.
*       500:
*         description: Server Error
*/

namedRouter.get('api.card-template.seo.details', '/card-template/seo/details', request_param.any(), templateController.seoDetails);





/**
* @swagger
* /card-template/multiple-details:
*   get:
*     summary: Card Template Details
*     tags:
*       - Card Template
*     security:
*       - Token: []
*     produces:
*       - application/json
*     parameters:
*       - in: query
*         name: id
*         description: Slug for fetching card template details.
*         required: true
*         schema:
*           type: string
*     responses:
*       200:
*         description: Card Template details fetched successfully.
*       400:
*         description: Bad Request (Slug is required or no data found).
*       500:
*         description: Server Error
*/

namedRouter.get('api.card-template.multiple.details', '/card-template/multiple-details', request_param.any(), templateController.detailsMultiple);




/**
* @swagger
* /card-template/update:
*   post: 
*     summary: Update Invitation Template Design
*     tags:
*       - Card Template
*     produces:
*       - application/json
*     parameters:
*       - in: body
*         name: template_id
*         description: Fetch details for the specified template ID.
*         required: true
*         schema:
*           type: object
*           properties:
*             template_id:
*               type: string
*               description: The ID of the card template to fetch details for.
*     responses:
*       200:
*         description: Card template details fetched successfully.
*       400:
*         description: Bad Request (Template ID is required or no data found).
*       500:
*         description: Server Error
*/

namedRouter.post('api.card-template.update', '/card-template/update', uploadFile.any(), templateController.updateTemplate);



namedRouter.post('api.card-template.trending.list', '/card-template/trending/list', request_param.any(), templateController.trendingList);


namedRouter.all('/card-template*', auth.authenticateAPI);


/**
* @swagger
* /card-template/favourite/add:
*   post: 
*     summary: Fetch Card Template Details
*     tags:
*       - Card Template
*     security:
*       - Token: []
*     produces:
*       - application/json
*     parameters:
*       - in: body
*         name: template_id
*         description: Fetch details for the specified template ID.
*         required: true
*         schema:
*           type: object
*           properties:
*             template_id:
*               type: string
*               description: The ID of the card template to fetch details for.
*     responses:
*       200:
*         description: Card template details fetched successfully.
*       400:
*         description: Bad Request (Template ID is required or no data found).
*       500:
*         description: Server Error
*/

namedRouter.post('api.card-template.favourite.add', '/card-template/favourite/add', request_param.any(), templateController.addFavourite);
/**
* @swagger
* /card-template/favourite/list:
*   get:
*     summary: Favourite List
*     tags:
*       - Card Template
*     security:
*       - Token: []
*     produces:
*       - application/json
*     parameters:
*       - in: query
*         name: page
*         description: Page number for pagination.
*         required: false  # Not required, can default to 1
*         type: integer
*         example: 1
*       - in: query
*         name: perpage
*         description: Number of templates to retrieve per page.
*         required: false  # Not required, can default to 10
*         type: integer
*         example: 10
*     responses:
*       200:
*         description: Favourite list fetched successfully.
*       400:
*         description: Bad Request
*       500:
*         description: Server Error
*/

namedRouter.get('api.card-template.favourite.list', '/card-template/favourite/list', request_param.any(), templateController.favouriteList);



module.exports = router;