const nodemailer = require('nodemailer');
const Email = require('email-templates');
const path = require('path');

class Mailer {
    constructor() {
        this._transport = nodemailer.createTransport({
            host: 'email-smtp.us-east-1.amazonaws.com',    // SES SMTP endpoint (adjust the region if needed)
            port: 587,                                     // 465 for SSL, 587 for TLS
            secure: false,                                 // true for port 465, false for 587
            auth: {
                user: process.env.SES_SMTP_USERNAME, 
                pass: process.env.SES_SMTP_PASSWORD  
            }
        });
        
        // Default profile picture path - using EverInvite logo
        this._defaultProfilePic = '/images/logo.png';
    }

    /* @Method: getDefaultProfilePic
    // @Description: Returns the URL of the default profile picture
    */
    getDefaultProfilePic() {
        return this._defaultProfilePic;
    }

    /* @Method: ensureProfilePic
    // @Description: Ensures a profile picture is available, uses EverInvite logo if none provided
    */
    ensureProfilePic(locals) {
        if (!locals) locals = {};
        
        // Always use EverInvite logo for profile pictures
        locals.profilePic = this._defaultProfilePic;
        locals.userProfilePic = this._defaultProfilePic;
        locals.avatar = this._defaultProfilePic;
        locals.defaultProfilePic = this._defaultProfilePic;
        
        return locals;
    }

    /* @Method: sendUserMail
    // @Description: For sending mail to users with profile picture support
    */
    async sendUserMail(from, to, subject, tplName, userData, additionalLocals = {}) {
        try {
            // Prepare locals with user data and profile picture
            let locals = {
                ...userData,
                ...additionalLocals
            };
            
            // Always use EverInvite logo for profile pictures
            locals.profilePic = this._defaultProfilePic;
            locals.userProfilePic = this._defaultProfilePic;
            locals.avatar = this._defaultProfilePic;
            
            return await this.sendMail(from, to, subject, tplName, locals);
        } catch (e) {
            console.error("User email send error:", e.message);
            return false;
        }
    }

    /* @Method: sendMail
    // @Description: For sending mail
    */
    async sendMail(from, to, subject, tplName, locals) {
        try {
            // Ensure profile picture is available (always EverInvite logo)
            locals = this.ensureProfilePic(locals);
            
            const templateDir = path.join(__dirname, "../views/", 'email-templates', tplName + '/html');
            
            const email = new Email({
                message: {
                    from: from
                },
                transport: {
                    jsonTransport: true
                },
                views: {
                    root: templateDir,
                    options: {
                        extension: 'ejs'
                    }
                }
            });

            let renderedHtml = await email.render(templateDir, locals);
            
            if (renderedHtml) {
                let options = {
                    from: from,
                    to: to,
                    subject: subject,
                    html: renderedHtml
                };
                // Allow passing attachments via locals._attachments
                if (locals && Array.isArray(locals._attachments) && locals._attachments.length > 0) {
                    options.attachments = locals._attachments;
                }
                
                let mailresponse = await this._transport.sendMail(options);
                return !!mailresponse;
            }
        } catch (e) {
            console.error("Email send error:", e.message);
            return false;
        }
    }
}

module.exports = new Mailer();
