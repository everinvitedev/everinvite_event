const passport = require("passport");
const passportJWT = require("passport-jwt");
const users = require('user/models/user.model');
const userDevicesRepo = require('user_devices/repositories/user_devices.repository');
const config = require('../config/index');
const requestIp = require('request-ip');
const geoip = require('geoip-lite');
const UAParser = require('ua-parser-js');
const ExtractJwt = passportJWT.ExtractJwt;
const Strategy = passportJWT.Strategy;
const params = {
    secretOrKey: config.auth.jwtSecret,
    jwtFromRequest: ExtractJwt.fromHeader('token')
};
const RequestHandler = require('../helper/RequestHandler');
const Logger = require('../helper/logger');
const logger = new Logger();
const requestHandler = new RequestHandler(logger);
const mongoose = require('mongoose');

module.exports = () => {
    const strategy = new Strategy(params, (payload, done) => {
        users.aggregate([
            { $match: { _id: mongoose.Types.ObjectId(payload.id) } },
            {
                $lookup: {
                    from: 'roles',
                    let: { role: '$role' },
                    pipeline: [
                        {
                            $match: {
                                $expr: {
                                    $and: [
                                        { $eq: ["$_id", "$$role"] }
                                    ]
                                }
                            }
                        },
                        {
                            $lookup: {
                                from: 'role_permissions',
                                let: { role: '$_id' },
                                pipeline: [
                                    {
                                        $match: {
                                            $expr: {
                                                $and: [
                                                    { $eq: ["$role", "$$role"] }
                                                ]
                                            }
                                        }
                                    },
                                    {
                                        $project: {
                                            isDeleted: 0
                                        }
                                    }
                                ],
                                as: 'role_permission'
                            }
                        },
                        {
                            $unwind: {
                                path: "$role_permission",
                                preserveNullAndEmptyArrays: true
                            }
                        },
                        {
                            $addFields: {
                                role_permission: "$role_permission.permissionall"
                            }
                        },
                        {
                            $project: {
                                isDeleted: 0
                            }
                        }
                    ],
                    as: 'role'
                }
            },
            { $unwind: "$role" },

            {
                $lookup: {
                    from: 'user_devices',
                    let: { userId: '$_id' },
                    pipeline: [
                        {
                            $match: {
                                $expr: {
                                    $and: [
                                        { $eq: ["$userId", "$$userId"] },
                                        { $eq: ["$isDeleted", false] },
                                    ]
                                }
                            }
                        },
                        {
                            $project: {
                                isDeleted: 0
                            }
                        }
                    ],
                    as: 'userdevices'
                }
            }
        ]).exec((err, user) => {
            if (err) {
                return done(err, false);
            }
            if (user && user.length) {
                done(null, user[0]);
            } else {
                done(null, false);
            }
        })
    });
    passport.use(strategy);
    return {
        initialize: () => {
            return passport.initialize();
        },
        authenticate: (req, res, next) => {
            passport.authenticate("jwt", config.auth.jwtSession, async (err, user, info) => {
                if (err) {
                    return next(err);
                }
                if (!user) {
                    return res.redirect('/')
                }
                if (user) {
                    if (user.role.role_permission) {

                        const permissionToUrlMap = {
                            'dashboard': ['/dashboard'],
                            'user_management': ['/user/listing', '/user/getall', '/user/insert', '/user/update', '/user/password-update', '/user/view/:id', '/user/security/:id', '/user/reset-password/:id', '/user/status-change/:id', '/user/delete/:id'],
                            'admin_user_management': ['/admin_user/listing', '/admin_user/getall', '/admin_user/insert', '/admin_user/view/:id', '/admin_user/security/:id', '/user/reset-password/:id', '/admin_user/password-update', '/admin_user/update', '/admin_user/delete/:id', '/admin_user/status-change/:id'],
                            'business_partners_management': ['/business-partners/list', '/business-partners/create', '/business-partners/insert', '/business-partners/edit/:id', '/business-partners/update', '/business-partners/status-change/:id', '/business-partners/delete/:id', '/business-partners/update/expiry'],
                            'business_requests_management': ['/business-partners/unapproved/list', '/business-partners/unapproved/status-change/:id'],
                            'role_permission_management': ['/role-permission/list', '/role-permission/edit/:id', '/role-permission/status-change/:id', '/role-permission/update', '/role-permission/delete/:id'],
                            'category_management': ['/category/list', '/category/getall', '/category/create', '/category/insert', '/category/edit/:id', '/category/update', '/category/status-change/:id', '/category/delete/:id'],
                            'sub_category_management': ['/sub_category/list', '/sub_category/getall', '/sub_category/create', '/sub_category/under/category/:category_id', '/sub_category/insert', '/sub_category/edit/:id', '/sub_category/update', '/sub_category/status-change/:id', '/sub_category/delete/:id'],
                            'color_management': ['/color/list', '/color/getall', '/color/create', '/color/insert', '/color/edit/:id', 'color/update', '/color/status-change/:id', '/color/delete/:id'],
                            'brand_management': ['/brand/list', '/brand/getall', '/brand/create', '/brand/insert', '/brand/edit/:id', '/brand/update', '/brand/status-change/:id', '/brand/delete/:id'],
                            'theme_management': ['/theme/list', '/theme/getall', '/theme/create', '/theme/insert', '/theme/edit/:id', '/theme/update', '/theme/status-change/:id', '/theme/delete/:id'],
                            'show_only_management': ['/show-only/list', '/show-only/getall', '/show-only/create', '/show-only/insert', '/show-only/edit/:id', '/show-only/update', '/show-only/status-change/:id', '/show-only/delete/:id'],
                            'card_template_plan_management': ['/card-template-plan/list', '/card-template-plan/getall', '/card-template-plan/insert', '/card-template-plan/edit/:id', '/card-template-plan/update', '/card-template-plan/status-change/:id', '/card-template-plan/delete/:id', '/card-template-plan/price'],
                            'card_template_management': ['/card-template/list', '/card-template/getall', '/card-template/create', '/card-template/insert', '/card-template/edit/:id', '/card-template/update', '/card-template/status-change/:id', '/card-template/delete/:id'],
                            'cms_management': ['/cms/list', '/cms/getall', '/cms/update'],
                            'about_us_management': ['/about-us/getall', '/about-us/edit', '/about-us/update'],
                            'faq_management': ['/faq-cms/list', '/faq-cms/getall', '/faq-cms/create', '/faq-cms/insert', '/faq-cms/edit/:id', '/faq-cms/update', '/faq-cms/status-change/:id', '/faq-cms/delete/:id'],
                            'faq_cms_management': ['/faq/list', '/faq/getall', '/faq/create', '/faq/insert', '/faq/edit', '/faq/update', '/faq/status-change/:id', '/faq/delete/:id'],
                            'home_seo_management': ['/home-seo/edit', '/home-seo/update'],
                            'payment_management': ['/payment/list', '/payment/getall'],
                            'contact_us_management': ['/contact-us/list', '/contact-us/getall', '/contact-us/detail/:id', '/contact-us/delete/:id', '/contact-us/status-change/:id', '/contact-us/reply'],
                            'home_seo_management': ['/home-seo/edit', '/home-seo/update'],
                            'settings_management': ['/settings/edit', '/settings/update'],
                            'seal_management': ['/seal/list', '/seal/getall', '/seal/create', '/seal/insert', '/seal/edit/:id', '/seal/update', '/seal/status-change/:id', '/seal/delete/:id'],
                            'stamp_management': ['/stamp/list', '/stamp/getall', '/stamp/create', '/stamp/insert', '/stamp/edit/:id', '/stamp/update', '/stamp/status-change/:id', '/stamp/delete/:id'],
                            'liner_management': ['/liner/list', '/liner/create', '/liner/getall', '/liner/insert', '/liner/edit/:id', '/liner/update', '/liner/status-change/:id', '/liner/delete/:id'],
                            'sticker_management': ['/sticker/list', '/sticker/getall', '/sticker/create', '/sticker/insert', '/sticker/edit/:id', '/sticker/update', '/sticker/status-change/:id', '/sticker/delete/:id'],
                            'texture_management': ['/texture/list', '/texture/getall', '/texture/create', '/texture/insert', '/texture/edit/:id', '/texture/update', '/texture/status-change/:id','/texture/delete/:id'],
                            'background_management': ['/background/list', '/background/getall', '/background/create', '/background/insert', '/background/edit/:id', '/background/update', '/background/status-change/:id', '/background/delete/:id'],
                            'gift_card_management': ['/gift-card/list', '/gift-card/getall', '/gift-card/create', '/gift-card/insert','/gift-card/edit/:id', '/gift-card/update', '/gift-card/status-change/:id', '/gift-card/delete/:id'],
                            'envelope_management': ['/envelope/list', '/envelope/getall', '/envelope/create', '/envelope/insert', '/envelope/edit/:id', '/envelope/update', '/envelope/status-change/:id', '/envelope/delete/:id'],
                            'user_logout': ['/logout']
                        };

                        const cUrl = req.path;
                        const userPermissions = user.role.role_permission;

                        let hasAccess = false;

                        for (let permission of userPermissions) {
                            const routes = permissionToUrlMap[permission];
                            if (routes) {
                                for (let route of routes) {
                                    // Convert route patterns like "/user/view/:id" to regex
                                    const regexPattern = '^' + route.replace(/:[^\s/]+/g, '[^/]+') + '$';
                                    const regex = new RegExp(regexPattern);
                                    if (regex.test(cUrl)) {
                                        hasAccess = true;
                                        break;
                                    }
                                }
                                if (hasAccess) break;
                            }
                        }

                        if (!hasAccess) {
                            return res.render('user/views/no-access.ejs', {
                                user: req.user
                            });
                        }
                    }



                    let token = req.headers['token'];
                    let parser = new UAParser();
                    let ua = req.headers['user-agent'];
                    let browserName = parser.setUA(ua).getBrowser().name;
                    let fullBrowserVersion = parser.setUA(ua).getBrowser().version;
                    let ip = requestIp.getClientIp(req);
                    if (ip) {
                        let ipDetails = geoip.lookup(ip);
                        if (ipDetails) {
                            let userdevices = [];
                            if (user.userdevices) {
                                userdevices = user.userdevices;
                            }

                            if (userdevices.length) {
                                let deviceData = _.findWhere(userdevices, { access_token: token });
                                if (deviceData && !deviceData.expired) {
                                    // userdevices = userdevices.map(item=>{return (item.access_token != token)?item:null});
                                    // userdevices = _.without(userdevices, null);
                                    let obj = {
                                        session_id: req.sessionID,
                                        deviceToken: (req.body && req.body.deviceToken) ? req.body.deviceToken : deviceData.deviceToken,
                                        deviceType: (req.body && req.body.deviceType) ? req.body.deviceType : deviceData.deviceType,
                                        ip: ip,
                                        ip_lat: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[0] : '',
                                        ip_long: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[1] : '',
                                        browserInfo: {
                                            name: browserName ? browserName : '',
                                            version: fullBrowserVersion ? fullBrowserVersion : '',
                                        },
                                        deviceInfo: {
                                            vendor: parser.setUA(ua).getDevice().vendor ? parser.setUA(ua).getDevice().vendor : '',
                                            model: parser.setUA(ua).getDevice().model ? parser.setUA(ua).getDevice().model : '',
                                            type: parser.setUA(ua).getDevice().type ? parser.setUA(ua).getDevice().type : '',
                                        },
                                        operatingSystem: {
                                            name: parser.setUA(ua).getOS().name ? parser.setUA(ua).getOS().name : '',
                                            version: parser.setUA(ua).getOS().version ? parser.setUA(ua).getOS().version : '',
                                        },
                                        last_active: Date.now(),
                                        createdAt: deviceData.createdAt ? new Date(deviceData.createdAt) : Date.now(),
                                        state: (ipDetails && ipDetails.region) ? ipDetails.region : '',
                                        country: (ipDetails && ipDetails.country) ? ipDetails.country : '',
                                        city: (ipDetails && ipDetails.city) ? ipDetails.city : '',
                                        timezone: (ipDetails && ipDetails.timezone) ? ipDetails.timezone : '',
                                        access_token: token,
                                        userId: user._id,
                                        role: user.role._id
                                    }

                                    // userdevices.push(obj);
                                    // await users.findByIdAndUpdate(user._id, { userdevices }, {
                                    //     new: true
                                    // });
                                    await userDevicesRepo.updateById(obj, deviceData._id);
                                } else if (deviceData && deviceData.expired) {
                                    await userDevicesRepo.delete(deviceData._id);
                                    // userdevices = userdevices.map(item=>{return (item.access_token != token)?item:null});
                                    // userdevices = _.without(userdevices, null);
                                    // await users.findByIdAndUpdate(user._id, { userdevices }, {
                                    //     new: true
                                    // });
                                    req.session.destroy(function (err) {
                                        res.redirect('/');
                                    });
                                } else {
                                    let obj = {
                                        session_id: req.sessionID,
                                        deviceToken: (req.body && req.body.deviceToken) ? req.body.deviceToken : '',
                                        deviceType: (req.body && req.body.deviceType) ? req.body.deviceType : 'Web',
                                        ip: ip,
                                        ip_lat: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[0] : '',
                                        ip_long: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[1] : '',
                                        browserInfo: {
                                            name: browserName ? browserName : '',
                                            version: fullBrowserVersion ? fullBrowserVersion : '',
                                        },
                                        deviceInfo: {
                                            vendor: parser.setUA(ua).getDevice().vendor ? parser.setUA(ua).getDevice().vendor : '',
                                            model: parser.setUA(ua).getDevice().model ? parser.setUA(ua).getDevice().model : '',
                                            type: parser.setUA(ua).getDevice().type ? parser.setUA(ua).getDevice().type : '',
                                        },
                                        operatingSystem: {
                                            name: parser.setUA(ua).getOS().name ? parser.setUA(ua).getOS().name : '',
                                            version: parser.setUA(ua).getOS().version ? parser.setUA(ua).getOS().version : '',
                                        },
                                        last_active: Date.now(),
                                        createdAt: Date.now(),
                                        state: (ipDetails && ipDetails.region) ? ipDetails.region : '',
                                        country: (ipDetails && ipDetails.country) ? ipDetails.country : '',
                                        city: (ipDetails && ipDetails.city) ? ipDetails.city : '',
                                        timezone: (ipDetails && ipDetails.timezone) ? ipDetails.timezone : '',
                                        access_token: token,
                                        userId: user._id,
                                        role: user.role._id
                                    }

                                    // userdevices.push(obj);
                                    // await users.findByIdAndUpdate(user._id, { userdevices }, {
                                    //     new: true
                                    // });
                                    await userDevicesRepo.save(obj);
                                }
                            } else {
                                let obj = {
                                    session_id: req.sessionID,
                                    deviceToken: (req.body && req.body.deviceToken) ? req.body.deviceToken : '',
                                    deviceType: (req.body && req.body.deviceType) ? req.body.deviceType : 'Web',
                                    ip: ip,
                                    ip_lat: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[0] : '',
                                    ip_long: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[1] : '',
                                    browserInfo: {
                                        name: browserName ? browserName : '',
                                        version: fullBrowserVersion ? fullBrowserVersion : '',
                                    },
                                    deviceInfo: {
                                        vendor: parser.setUA(ua).getDevice().vendor ? parser.setUA(ua).getDevice().vendor : '',
                                        model: parser.setUA(ua).getDevice().model ? parser.setUA(ua).getDevice().model : '',
                                        type: parser.setUA(ua).getDevice().type ? parser.setUA(ua).getDevice().type : '',
                                    },
                                    operatingSystem: {
                                        name: parser.setUA(ua).getOS().name ? parser.setUA(ua).getOS().name : '',
                                        version: parser.setUA(ua).getOS().version ? parser.setUA(ua).getOS().version : '',
                                    },
                                    last_active: Date.now(),
                                    createdAt: Date.now(),
                                    state: (ipDetails && ipDetails.region) ? ipDetails.region : '',
                                    country: (ipDetails && ipDetails.country) ? ipDetails.country : '',
                                    city: (ipDetails && ipDetails.city) ? ipDetails.city : '',
                                    timezone: (ipDetails && ipDetails.timezone) ? ipDetails.timezone : '',
                                    access_token: token,
                                    userId: user._id,
                                    role: user.role._id
                                }

                                // userdevices.push(obj);
                                await userDevicesRepo.save(obj);
                                // await users.findByIdAndUpdate(user._id, { userdevices }, {
                                //     new: true
                                // });
                            }
                        } else {
                            let userdevices = [];
                            if (user.userdevices) {
                                userdevices = user.userdevices;
                            }
                            if (userdevices.length) {
                                let deviceData = _.findWhere(userdevices, { access_token: token });
                                if (deviceData && !deviceData.expired) {
                                    // userdevices = userdevices.map(item=>{return (item.access_token != token)?item:null});
                                    // userdevices = _.without(userdevices, null);
                                    let obj = {
                                        session_id: req.sessionID,
                                        deviceToken: (req.body && req.body.deviceToken) ? req.body.deviceToken : deviceData.deviceToken,
                                        deviceType: (req.body && req.body.deviceType) ? req.body.deviceType : deviceData.deviceType,
                                        ip: ip,
                                        ip_lat: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[0] : '',
                                        ip_long: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[1] : '',
                                        browserInfo: {
                                            name: browserName ? browserName : '',
                                            version: fullBrowserVersion ? fullBrowserVersion : '',
                                        },
                                        deviceInfo: {
                                            vendor: parser.setUA(ua).getDevice().vendor ? parser.setUA(ua).getDevice().vendor : '',
                                            model: parser.setUA(ua).getDevice().model ? parser.setUA(ua).getDevice().model : '',
                                            type: parser.setUA(ua).getDevice().type ? parser.setUA(ua).getDevice().type : '',
                                        },
                                        operatingSystem: {
                                            name: parser.setUA(ua).getOS().name ? parser.setUA(ua).getOS().name : '',
                                            version: parser.setUA(ua).getOS().version ? parser.setUA(ua).getOS().version : '',
                                        },
                                        last_active: Date.now(),
                                        createdAt: deviceData.createdAt ? new Date(deviceData.createdAt) : Date.now(),
                                        state: (ipDetails && ipDetails.region) ? ipDetails.region : '',
                                        country: (ipDetails && ipDetails.country) ? ipDetails.country : '',
                                        city: (ipDetails && ipDetails.city) ? ipDetails.city : '',
                                        timezone: (ipDetails && ipDetails.timezone) ? ipDetails.timezone : '',
                                        access_token: token,
                                        userId: user._id,
                                        role: user.role._id
                                    }

                                    // userdevices.push(obj);
                                    // await users.findByIdAndUpdate(user._id, { userdevices }, {
                                    //     new: true
                                    // });
                                    await userDevicesRepo.updateById(obj, deviceData._id);
                                } else if (deviceData && deviceData.expired) {
                                    await userDevicesRepo.delete(deviceData._id);
                                    // userdevices = userdevices.map(item=>{return (item.access_token != token)?item:null});
                                    // userdevices = _.without(userdevices, null);
                                    // await users.findByIdAndUpdate(user._id, { userdevices }, {
                                    //     new: true
                                    // });
                                    req.session.destroy(function (err) {
                                        res.redirect('/');
                                    });
                                } else {
                                    let obj = {
                                        session_id: req.sessionID,
                                        deviceToken: (req.body && req.body.deviceToken) ? req.body.deviceToken : '',
                                        deviceType: (req.body && req.body.deviceType) ? req.body.deviceType : 'Web',
                                        ip: ip,
                                        ip_lat: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[0] : '',
                                        ip_long: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[1] : '',
                                        browserInfo: {
                                            name: browserName ? browserName : '',
                                            version: fullBrowserVersion ? fullBrowserVersion : '',
                                        },
                                        deviceInfo: {
                                            vendor: parser.setUA(ua).getDevice().vendor ? parser.setUA(ua).getDevice().vendor : '',
                                            model: parser.setUA(ua).getDevice().model ? parser.setUA(ua).getDevice().model : '',
                                            type: parser.setUA(ua).getDevice().type ? parser.setUA(ua).getDevice().type : '',
                                        },
                                        operatingSystem: {
                                            name: parser.setUA(ua).getOS().name ? parser.setUA(ua).getOS().name : '',
                                            version: parser.setUA(ua).getOS().version ? parser.setUA(ua).getOS().version : '',
                                        },
                                        last_active: Date.now(),
                                        createdAt: Date.now(),
                                        state: (ipDetails && ipDetails.region) ? ipDetails.region : '',
                                        country: (ipDetails && ipDetails.country) ? ipDetails.country : '',
                                        city: (ipDetails && ipDetails.city) ? ipDetails.city : '',
                                        timezone: (ipDetails && ipDetails.timezone) ? ipDetails.timezone : '',
                                        access_token: token,
                                        userId: user._id,
                                        role: user.role._id
                                    }

                                    await userDevicesRepo.save(obj);
                                    // userdevices.push(obj);
                                    // await users.findByIdAndUpdate(user._id, { userdevices }, {
                                    //     new: true
                                    // });
                                }
                            } else {
                                let obj = {
                                    session_id: req.sessionID,
                                    deviceToken: (req.body && req.body.deviceToken) ? req.body.deviceToken : '',
                                    deviceType: (req.body && req.body.deviceType) ? req.body.deviceType : 'Web',
                                    ip: ip,
                                    ip_lat: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[0] : '',
                                    ip_long: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[1] : '',
                                    browserInfo: {
                                        name: browserName ? browserName : '',
                                        version: fullBrowserVersion ? fullBrowserVersion : '',
                                    },
                                    deviceInfo: {
                                        vendor: parser.setUA(ua).getDevice().vendor ? parser.setUA(ua).getDevice().vendor : '',
                                        model: parser.setUA(ua).getDevice().model ? parser.setUA(ua).getDevice().model : '',
                                        type: parser.setUA(ua).getDevice().type ? parser.setUA(ua).getDevice().type : '',
                                    },
                                    operatingSystem: {
                                        name: parser.setUA(ua).getOS().name ? parser.setUA(ua).getOS().name : '',
                                        version: parser.setUA(ua).getOS().version ? parser.setUA(ua).getOS().version : '',
                                    },
                                    last_active: Date.now(),
                                    createdAt: Date.now(),
                                    state: (ipDetails && ipDetails.region) ? ipDetails.region : '',
                                    country: (ipDetails && ipDetails.country) ? ipDetails.country : '',
                                    city: (ipDetails && ipDetails.city) ? ipDetails.city : '',
                                    timezone: (ipDetails && ipDetails.timezone) ? ipDetails.timezone : '',
                                    access_token: token,
                                    userId: user._id,
                                    role: user.role._id
                                }

                                // userdevices.push(obj);
                                await userDevicesRepo.save(obj);
                                // await users.findByIdAndUpdate(user._id, { userdevices }, {
                                //     new: true
                                // });
                            }
                        }
                    }

                    if (user.userdevices) {
                        delete user.userdevices;
                    }
                    req.user = user;
                    return next();
                } else {
                    return res.redirect('/');
                }

            })(req, res, next);
        },
        // This is for webservice jwt token check //
        authenticateAPI: (req, res, next) => {
            passport.authenticate("jwt", config.auth.jwtSession, async (err, user) => {
                if (err) {
                    return requestHandler.throwError(400, 'bad request', 'Please provide a vaid token, your token might have expired')({ token_expired: true, auth: false });
                }
                if (!user) {
                    return requestHandler.sendError(req, res, { status: 401, token_expired: true, auth: false, message: 'Sorry user not found!' });
                }
                if (user) {
                    let token = req.headers['token'];
                    let parser = new UAParser();
                    let ua = req.headers['user-agent'];
                    let browserName = parser.setUA(ua).getBrowser().name;
                    let fullBrowserVersion = parser.setUA(ua).getBrowser().version;
                    let ip = requestIp.getClientIp(req);
                    if (ip) {
                        let ipDetails = geoip.lookup(ip);
                        if (ipDetails) {
                            let userdevices = [];
                            if (user.userdevices) {
                                userdevices = user.userdevices;
                            }

                            if (userdevices.length) {
                                let deviceData = _.findWhere(userdevices, { access_token: token });
                                if (deviceData && !deviceData.expired) {
                                    let obj = {
                                        deviceToken: (req.body && req.body.deviceToken) ? req.body.deviceToken : deviceData.deviceToken,
                                        deviceType: (req.body && req.body.deviceType) ? req.body.deviceType : deviceData.deviceType,
                                        ip: ip,
                                        ip_lat: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[0] : '',
                                        ip_long: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[1] : '',
                                        browserInfo: {
                                            name: browserName ? browserName : '',
                                            version: fullBrowserVersion ? fullBrowserVersion : '',
                                        },
                                        deviceInfo: {
                                            vendor: parser.setUA(ua).getDevice().vendor ? parser.setUA(ua).getDevice().vendor : '',
                                            model: parser.setUA(ua).getDevice().model ? parser.setUA(ua).getDevice().model : '',
                                            type: parser.setUA(ua).getDevice().type ? parser.setUA(ua).getDevice().type : '',
                                        },
                                        operatingSystem: {
                                            name: parser.setUA(ua).getOS().name ? parser.setUA(ua).getOS().name : '',
                                            version: parser.setUA(ua).getOS().version ? parser.setUA(ua).getOS().version : '',
                                        },
                                        last_active: Date.now(),
                                        createdAt: deviceData.createdAt ? new Date(deviceData.createdAt) : Date.now(),
                                        state: (ipDetails && ipDetails.region) ? ipDetails.region : '',
                                        country: (ipDetails && ipDetails.country) ? ipDetails.country : '',
                                        city: (ipDetails && ipDetails.city) ? ipDetails.city : '',
                                        timezone: (ipDetails && ipDetails.timezone) ? ipDetails.timezone : '',
                                        access_token: token,
                                        userId: user._id,
                                        role: user.role._id
                                    }

                                    await userDevicesRepo.updateById(obj, deviceData._id);
                                } else if (deviceData && deviceData.expired) {
                                    await userDevicesRepo.delete(deviceData._id);
                                    return requestHandler.throwError(400, 'bad request', 'Please sign in again to continue.')({ token_expired: true, auth: false });
                                } else {
                                    let obj = {
                                        deviceToken: (req.body && req.body.deviceToken) ? req.body.deviceToken : '',
                                        deviceType: (req.body && req.body.deviceType) ? req.body.deviceType : 'Web',
                                        ip: ip,
                                        ip_lat: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[0] : '',
                                        ip_long: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[1] : '',
                                        browserInfo: {
                                            name: browserName ? browserName : '',
                                            version: fullBrowserVersion ? fullBrowserVersion : '',
                                        },
                                        deviceInfo: {
                                            vendor: parser.setUA(ua).getDevice().vendor ? parser.setUA(ua).getDevice().vendor : '',
                                            model: parser.setUA(ua).getDevice().model ? parser.setUA(ua).getDevice().model : '',
                                            type: parser.setUA(ua).getDevice().type ? parser.setUA(ua).getDevice().type : '',
                                        },
                                        operatingSystem: {
                                            name: parser.setUA(ua).getOS().name ? parser.setUA(ua).getOS().name : '',
                                            version: parser.setUA(ua).getOS().version ? parser.setUA(ua).getOS().version : '',
                                        },
                                        last_active: Date.now(),
                                        createdAt: Date.now(),
                                        state: (ipDetails && ipDetails.region) ? ipDetails.region : '',
                                        country: (ipDetails && ipDetails.country) ? ipDetails.country : '',
                                        city: (ipDetails && ipDetails.city) ? ipDetails.city : '',
                                        timezone: (ipDetails && ipDetails.timezone) ? ipDetails.timezone : '',
                                        access_token: token,
                                        userId: user._id,
                                        role: user.role._id
                                    }

                                    await userDevicesRepo.save(obj);
                                }
                            } else {
                                let obj = {
                                    deviceToken: (req.body && req.body.deviceToken) ? req.body.deviceToken : '',
                                    deviceType: (req.body && req.body.deviceType) ? req.body.deviceType : 'Web',
                                    ip: ip,
                                    ip_lat: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[0] : '',
                                    ip_long: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[1] : '',
                                    browserInfo: {
                                        name: browserName ? browserName : '',
                                        version: fullBrowserVersion ? fullBrowserVersion : '',
                                    },
                                    deviceInfo: {
                                        vendor: parser.setUA(ua).getDevice().vendor ? parser.setUA(ua).getDevice().vendor : '',
                                        model: parser.setUA(ua).getDevice().model ? parser.setUA(ua).getDevice().model : '',
                                        type: parser.setUA(ua).getDevice().type ? parser.setUA(ua).getDevice().type : '',
                                    },
                                    operatingSystem: {
                                        name: parser.setUA(ua).getOS().name ? parser.setUA(ua).getOS().name : '',
                                        version: parser.setUA(ua).getOS().version ? parser.setUA(ua).getOS().version : '',
                                    },
                                    last_active: Date.now(),
                                    createdAt: Date.now(),
                                    state: (ipDetails && ipDetails.region) ? ipDetails.region : '',
                                    country: (ipDetails && ipDetails.country) ? ipDetails.country : '',
                                    city: (ipDetails && ipDetails.city) ? ipDetails.city : '',
                                    timezone: (ipDetails && ipDetails.timezone) ? ipDetails.timezone : '',
                                    access_token: token,
                                    userId: user._id,
                                    role: user.role._id
                                }

                                await userDevicesRepo.save(obj);
                            }
                        } else {
                            let userdevices = [];
                            if (user.userdevices) {
                                userdevices = user.userdevices;
                            }
                            if (userdevices.length) {
                                let deviceData = _.findWhere(userdevices, { access_token: token });
                                if (deviceData && !deviceData.expired) {
                                    let obj = {
                                        deviceToken: (req.body && req.body.deviceToken) ? req.body.deviceToken : deviceData.deviceToken,
                                        deviceType: (req.body && req.body.deviceType) ? req.body.deviceType : deviceData.deviceType,
                                        ip: ip,
                                        ip_lat: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[0] : '',
                                        ip_long: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[1] : '',
                                        browserInfo: {
                                            name: browserName ? browserName : '',
                                            version: fullBrowserVersion ? fullBrowserVersion : '',
                                        },
                                        deviceInfo: {
                                            vendor: parser.setUA(ua).getDevice().vendor ? parser.setUA(ua).getDevice().vendor : '',
                                            model: parser.setUA(ua).getDevice().model ? parser.setUA(ua).getDevice().model : '',
                                            type: parser.setUA(ua).getDevice().type ? parser.setUA(ua).getDevice().type : '',
                                        },
                                        operatingSystem: {
                                            name: parser.setUA(ua).getOS().name ? parser.setUA(ua).getOS().name : '',
                                            version: parser.setUA(ua).getOS().version ? parser.setUA(ua).getOS().version : '',
                                        },
                                        last_active: Date.now(),
                                        createdAt: deviceData.createdAt ? new Date(deviceData.createdAt) : Date.now(),
                                        state: (ipDetails && ipDetails.region) ? ipDetails.region : '',
                                        country: (ipDetails && ipDetails.country) ? ipDetails.country : '',
                                        city: (ipDetails && ipDetails.city) ? ipDetails.city : '',
                                        timezone: (ipDetails && ipDetails.timezone) ? ipDetails.timezone : '',
                                        access_token: token,
                                        userId: user._id,
                                        role: user.role._id
                                    }

                                    await userDevicesRepo.updateById(obj, deviceData._id);
                                } else if (deviceData && deviceData.expired) {
                                    await userDevicesRepo.delete(deviceData._id);
                                    return requestHandler.throwError(400, 'bad request', 'Please sign in again to continue.')({ token_expired: true, auth: false });
                                } else {
                                    let obj = {
                                        deviceToken: (req.body && req.body.deviceToken) ? req.body.deviceToken : '',
                                        deviceType: (req.body && req.body.deviceType) ? req.body.deviceType : 'Web',
                                        ip: ip,
                                        ip_lat: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[0] : '',
                                        ip_long: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[1] : '',
                                        browserInfo: {
                                            name: browserName ? browserName : '',
                                            version: fullBrowserVersion ? fullBrowserVersion : '',
                                        },
                                        deviceInfo: {
                                            vendor: parser.setUA(ua).getDevice().vendor ? parser.setUA(ua).getDevice().vendor : '',
                                            model: parser.setUA(ua).getDevice().model ? parser.setUA(ua).getDevice().model : '',
                                            type: parser.setUA(ua).getDevice().type ? parser.setUA(ua).getDevice().type : '',
                                        },
                                        operatingSystem: {
                                            name: parser.setUA(ua).getOS().name ? parser.setUA(ua).getOS().name : '',
                                            version: parser.setUA(ua).getOS().version ? parser.setUA(ua).getOS().version : '',
                                        },
                                        last_active: Date.now(),
                                        createdAt: Date.now(),
                                        state: (ipDetails && ipDetails.region) ? ipDetails.region : '',
                                        country: (ipDetails && ipDetails.country) ? ipDetails.country : '',
                                        city: (ipDetails && ipDetails.city) ? ipDetails.city : '',
                                        timezone: (ipDetails && ipDetails.timezone) ? ipDetails.timezone : '',
                                        access_token: token,
                                        userId: user._id,
                                        role: user.role._id
                                    }

                                    await userDevicesRepo.save(obj);
                                }
                            } else {
                                let obj = {
                                    deviceToken: (req.body && req.body.deviceToken) ? req.body.deviceToken : '',
                                    deviceType: (req.body && req.body.deviceType) ? req.body.deviceType : 'Web',
                                    ip: ip,
                                    ip_lat: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[0] : '',
                                    ip_long: (ipDetails && ipDetails.ll.length > 1) ? ipDetails.ll[1] : '',
                                    browserInfo: {
                                        name: browserName ? browserName : '',
                                        version: fullBrowserVersion ? fullBrowserVersion : '',
                                    },
                                    deviceInfo: {
                                        vendor: parser.setUA(ua).getDevice().vendor ? parser.setUA(ua).getDevice().vendor : '',
                                        model: parser.setUA(ua).getDevice().model ? parser.setUA(ua).getDevice().model : '',
                                        type: parser.setUA(ua).getDevice().type ? parser.setUA(ua).getDevice().type : '',
                                    },
                                    operatingSystem: {
                                        name: parser.setUA(ua).getOS().name ? parser.setUA(ua).getOS().name : '',
                                        version: parser.setUA(ua).getOS().version ? parser.setUA(ua).getOS().version : '',
                                    },
                                    last_active: Date.now(),
                                    createdAt: Date.now(),
                                    state: (ipDetails && ipDetails.region) ? ipDetails.region : '',
                                    country: (ipDetails && ipDetails.country) ? ipDetails.country : '',
                                    city: (ipDetails && ipDetails.city) ? ipDetails.city : '',
                                    timezone: (ipDetails && ipDetails.timezone) ? ipDetails.timezone : '',
                                    access_token: token,
                                    userId: user._id,
                                    role: user.role._id
                                }

                                await userDevicesRepo.save(obj);
                            }
                        }
                    }

                    if (user.userdevices) {
                        delete user.userdevices;
                    }
                }
                req.user = user;
                return next();
            })(req, res, next);
        }
    };
};