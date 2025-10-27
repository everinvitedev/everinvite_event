'use strict';
let allow_to_navigate = true;

let FormControls = function () {
    let addNewUserValidation = function () {
        $("#add-new-user").validate({
            rules: {
                fullName: {
                    required: true,
                    letterswithbasicpunc: true,
                    minlength: 3
                },
                email: {
                    required: true,
                    email: true,
                    pattern: /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/,

                },
                bio: {
                    maxlength: 30
                }
            },
            messages: {
                fullName: {
                    required: "Please enter fullname",
                    letterswithbasicpunc: "Please enter alphabets only",
                    minlength: "Please enter a valid fullname"
                },
                email: {
                    required: "Please enter email",
                    email: "Please enter a valid email",
                    pattern: "Please enter valid email"
                },
                bio: {
                    maxlength: "Please enter bio within limit"
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                $(form).submit();
            }
        });
    }

    let adminAcntFrmValidation = function () {
        $("#adminAcntFrm").validate({
            rules: {
                first_name: {
                    required: true,
                    letterswithbasicpunc: true,
                    minlength: 3
                },
                last_name: {
                    required: true,
                    letterswithbasicpunc: true,
                    minlength: 3
                },
                email: {
                    required: true,
                    email: true,
                    pattern: /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/,

                }
            },
            messages: {
                first_name: {
                    required: "Please enter your first name",
                    letterswithbasicpunc: "Please enter alphabets only",
                    minlength: "Please enter a valid firstname"
                },
                last_name: {
                    required: "Please enter your last name",
                    letterswithbasicpunc: "Please enter alphabets only",
                    minlength: "Please enter a valid lastname"
                },
                email: {
                    required: "Please enter email",
                    email: "Please enter a valid email",
                    pattern: "Please enter a valid email"
                },
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }

    let adminChangePasswordValidation = function () {
        $("#adminChangePassword").validate({
            rules: {
                'old_password': {
                    required: true
                },
                'password': {
                    required: true,
                    minlength: 8
                },
                'confirm-new-password': {
                    required: true,
                    minlength: 8,
                    equalTo: '#account-new-password'
                }
            },
            messages: {
                'old_password': {
                    required: 'Enter old password'
                },
                'password': {
                    required: 'Enter new password',
                    minlength: 'Please Enter at least 8 characters requirements'
                },
                'confirm-new-password': {
                    required: 'Please confirm new password',
                    minlength: 'Please Enter at least 8 characters requirements',
                    equalTo: 'The password and its confirm are not the same'
                }
            },
            invalidHandler: function (event, validator) {
                // allow_to_navigate = false;
            },
            submitHandler: function (form) {
                // allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }

    let formChangePasswordValidation = function () {
        $("#formChangePassword").validate({
            rules: {
                newPassword: {
                    required: true,
                    pattern: /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
                    minlength: 8
                },
                confirmPassword: {
                    required: true,
                    minlength: 8,
                    equalTo: '#newPassword'
                }
            },
            messages: {
                newPassword: {
                    required: 'Enter new password',
                    pattern: "Minimum 8 characters long, uppercase, lowercase, number & symbol is required",
                    minlength: 'Enter at least 8 characters'
                },
                confirmPassword: {
                    required: 'Please confirm new password',
                    minlength: 'Please Enter at least 8 characters requirements',
                    equalTo: 'The entered password and its confirmation do not match.'
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }

    let addNewCmsValidation = function () {
        $("#add-new-cms").validate({
            rules: {
                'title': {
                    required: true,
                    customMinLength: 3,
                    // pattern: /^[a-zA-Z\s]{3,}$/,
                }
            },
            messages: {
                'title': {
                    required: 'Title is required',
                    customMinLength: "Please enter a valid title",
                    // pattern: "Please enter valid title"
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }
    let addLeadsFormValidation = function () {
        $("#addLeadsForm").validate({
            rules: {
                'title': {
                    required: true,
                    minlength: 2
                },
                'contact_number': {
                    required: true,
                    number: true,
                    minlength: 8,
                    maxlength: 15
                },
                // email: {
                //     required: true,
                //     email: true,
                //     pattern: /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/,
                // },
                'address': {
                    required: true,
                    minlength: 3
                },
                // 'lead_date':{
                //     required:true,
                // }
            },
            messages: {
                'title': {
                    required: 'Title is required',
                    minlength: "Please enter a valid title minimum 2 characters"
                },
                'contact_number': {
                    required: 'Contact number is required',
                    number: "Please enter only number",
                    minlength: 'Please Enter 8 digit minimum',
                    maxlength: 'Please Enter 15 digit maximum'
                },
                // email: {
                //     required: "Please enter email",
                //     email: "Please enter a valid email",
                //     pattern: "Please enter a valid email"
                // },
                'address': {
                    required: "Location is required",
                    minlength: "Plase enter valid Location"
                },
                // 'lead_date':{
                //     required:"Please select date",
                // }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }
    let editUserFormValidation = function () {
        $("#editUserForm").validate({
            rules: {
                'first_name': {
                    required: true,
                    pattern: /^[a-zA-Z\s]{2,}$/,
                },
                'contact_number': {
                    required: true,
                    number: true,
                    minlength: 8,
                    maxlength: 15
                },
                'email': {
                    required: true,
                    email: true,
                    pattern: /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/,
                },
                'last_name': {
                    required: true,
                    pattern: /^[a-zA-Z\s]{2,}$/,
                },
            },
            messages: {
                'first_name': {
                    required: 'First name is required',
                    pattern: "Please enter a valid first name minimum 2 characters"
                },
                'contact_number': {
                    required: 'Contact number is required',
                    number: "Please enter only number",
                    minlength: 'Please Enter 8 digit minimum',
                    maxlength: 'Please Enter 15 digit maximum'
                },
                'email': {
                    required: "Please enter email",
                    email: "Please enter a valid email",
                    pattern: "Please enter a valid email"
                },
                'last_name': {
                    required: "Last name is required",
                    pattern: "Plase enter valid last name minimum 2 characters"
                },
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }

    let addMemberFormValidation = function () {
        $("#addMemberForm").validate({
            rules: {
                'first_name': {
                    required: true,
                    minlength: 2
                },
                'last_name': {
                    required: true,
                    minlength: 2
                },
                'phone': {
                    required: true,
                    number: true,
                    minlength: 8,
                    maxlength: 15
                },
                'email': {
                    required: true,
                    email: true,
                    pattern: /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/,
                },

            },
            messages: {
                'first_name': {
                    required: 'First Name is required',
                    minlength: "Please enter a valid first name minimum 2 characters"
                },
                'last_name': {
                    required: 'Last Name is required',
                    minlength: "Please enter a valid last name minimum 2 characters"
                },
                'phone': {
                    required: 'Contact number is required',
                    number: "Please enter only number",
                    minlength: 'Please Enter 8 digit minimum',
                    maxlength: 'Please Enter 15 digit maximum'
                },
                'email': {
                    required: 'Email is required',
                    email: "Plase enter valid email address",
                    pattern: "Please enter valid email address"
                },
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }
    let settingsformValidation = function () {
        $("#settingsform").validate({
            rules: {
                'contactNumber': {
                    required: true,
                    phoneUS: true
                },
                'email': {
                    required: true,
                    email: true,
                    pattern: /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/,

                },
                'address': {
                    required: true
                },
                'playstoreURL': {
                    required: true,
                    url: true,
                    pattern: /play\.google/
                },
                'applestoreURL': {
                    required: true,
                    url: true,
                    pattern: /apple/
                },
                'socialLinks.fb': {
                    required: true,
                    url: true,
                    pattern: /^(https?:\/\/)?((w{3}\.)?)facebook\.com\/.*/i
                },
                'socialLinks.twtr': {
                    required: true,
                    url: true,
                    // pattern:/^https:\/\/twitter\.com\/[a-zA-Z0-9_]{1,15}$/i
                    pattern: /^(https?:\/\/)?((w{3}\.)?)twitter\.com\/.*/i
                },
                'socialLinks.insta': {
                    required: true,
                    url: true,
                    pattern: /^(https?:\/\/)?((w{3}\.)?)instagram\.com\/.*/i
                },
                'socialLinks.lnkdn': {
                    required: true,
                    url: true,
                    pattern: /^(https?:\/\/)?((w{3}\.)?)linkedin\.com\/.*/i
                }
            },
            messages: {
                'contactNumber': {
                    required: 'Contact Number is required',
                    phoneUS: "US Contact Number is required"
                },
                'email': {
                    required: 'Email is required',
                    email: "Please enter a valid email",
                    pattern: "Please enter valid email"
                },
                'address': {
                    required: 'Address is required'
                },
                'playstoreURL': {
                    required: 'Play Store URL is required',
                    url: "Please enter a valid URL",
                    pattern: "Please enter a valid Google Play Store URL"
                },
                'applestoreURL': {
                    required: 'Apple Store URL is required',
                    url: "Please enter a valid URL",
                    pattern: "Please enter a valid Apple App Store URL"
                },
                'socialLinks.fb': {
                    required: 'Facebook URL is required',
                    url: "Please enter a valid URL",
                    pattern: "Please enter a valid Facebook URL"
                },
                'socialLinks.twtr': {
                    required: 'Twitter URL is required',
                    url: "Please enter a valid URL",
                    pattern: "Please enter a valid Twitter URL"
                },
                'socialLinks.insta': {
                    required: 'Instagram URL is required',
                    url: "Please enter a valid URL",
                    pattern: "Please enter a valid Instagram URL"
                },
                'socialLinks.lnkdn': {
                    required: 'LinkedIn URL is required',
                    url: "Please enter a valid URL",
                    pattern: "Please enter a valid LinkedIn URL"
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }

    let categoryAddformValidation = function () {
        $("#categoryAddform").validate({
            rules: {
                'title': {
                    required: true
                }
            },
            messages: {
                'title': {
                    required: 'Title is required'
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }
    let cardtemplateAddformValidation = function () {
        $("#templateAddform").validate({
            rules: {
                'title': {
                    required: true
                },
                'category_id': {
                    required: true
                },
                'subcategory_id': {
                    required: true
                },
                'upload_type': {
                    required: true
                },
                'variant': {
                    required: true
                },
                'brand_id': {
                    required: true
                },
                'theme_id': {
                    required: true
                },
                'show_only_id': {
                    required: true
                },
                // 'image': {
                //     required: true
                // },
                'description': {
                    required: true
                },
                'type': {
                    required: true
                }
            },
            messages: {
                'title': {
                    required: 'Title is required'
                },
                'category_id': {
                    required: 'Category is required'
                },
                'subcategory_id': {
                    required: 'Sub category is required'
                },
                'upload_type': {
                    required: 'Upload type is required'
                },
                'variant': {
                    required: 'Variant is required'
                },
                'brand_id': {
                    required: 'Brand is required'
                },
                'theme_id': {
                    required: 'Theme is required'
                },
                'show_only_id': {
                    required: 'Show Only is required'
                },
                // 'image': {
                //     required: 'Image is required'
                // },
                'description': {
                    required: 'Description is required'
                },
                'type': {
                    required: 'Type is required'
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }
    let cardtemplateEditformValidation = function () {
        $("#template-Edit-frm").validate({
            rules: {
                'title': {
                    required: true
                },
                'category_id': {
                    required: true
                },
                'subcategory_id': {
                    required: true
                },
                'upload_type': {
                    required: true
                },
                'variant': {
                    required: true
                },
                'brand_id': {
                    required: true
                },
                'theme_id': {
                    required: true
                },
                'show_only_id': {
                    required: true
                },
                // 'image': {
                //     required: true
                // },
                'description': {
                    required: true
                },
                'type': {
                    required: true
                }
            },
            messages: {
                'title': {
                    required: 'Title is required'
                },
                'category_id': {
                    required: 'Category is required'
                },
                'subcategory_id': {
                    required: 'Sub category is required'
                },
                'upload_type': {
                    required: 'Upload type is required'
                },
                'variant': {
                    required: 'Variant is required'
                },
                'brand_id': {
                    required: 'Brand is required'
                },
                'theme_id': {
                    required: 'Theme is required'
                },
                'show_only_id': {
                    required: 'Show Only is required'
                },
                // 'image': {
                //     required: 'Image is required'
                // },
                'description': {
                    required: 'Description is required'
                },
                'type': {
                    required: 'Type is required'
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }
    let aboutUsEditformValidation = function () {
        $("#about-us-Edit-frm").validate({
            rules: {
                'section_1_title': {
                    required: true
                },
                'section_2_title': {
                    required: true
                },
                'section_3_title': {
                    required: true
                },
                'section_4_title': {
                    required: true
                },
                'section_5_title': {
                    required: true
                },
                'section_6_title': {
                    required: true
                }

            },
            messages: {
                'section_1_title': {
                    required: 'Title is required'
                },
                'section_2_title': {
                    required: 'Title is required'
                },
                'section_3_title': {
                    required: 'Title is required'
                },
                'section_4_title': {
                    required: 'Title is required'
                },
                'section_5_title': {
                    required: 'Title is required'
                },
                'section_6_title': {
                    required: 'Title is required'
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }

    let faqAddformValidation = function () {
        $("#faq-Add-frm").validate({
            rules: {
                'header_title': {
                    required: true
                },
                'header_description': {
                    required: true
                },
                'title': {
                    required: true
                },
                'description': {
                    required: true
                }

            },
            messages: {
                'header_title': {
                    required: 'Title is required'
                },
                'header_description': {
                    required: 'Description is required'
                },
                'title': {
                    required: 'Title is required'
                },
                'description': {
                    required: 'Description is required'
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }

    let faqEditformValidation = function () {
        $("#edit-faq-form").validate({
            rules: {
                'header_title': {
                    required: true
                },
                'header_description': {
                    required: true
                },
                'title': {
                    required: true
                },
                'description': {
                    required: true
                }

            },
            messages: {
                'header_title': {
                    required: 'Title is required'
                },
                'header_description': {
                    required: 'Description is required'
                },
                'title': {
                    required: 'Title is required'
                },
                'description': {
                    required: 'Description is required'
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }
    let faqCmsAddformValidation = function () {
        $("#addFaqForm").validate({
            rules: {
                'question': {
                    required: true
                },
                'answer': {
                    required: true
                }

            },
            messages: {
                'question': {
                    required: 'Title is required'
                },
                'answer': {
                    required: 'Description is required'
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }
    let faqCmsEditformValidation = function () {
        $("#editFaqForm").validate({
            rules: {
                'question': {
                    required: true
                },
                'answer': {
                    required: true
                }

            },
            messages: {
                'question': {
                    required: 'Title is required'
                },
                'answer': {
                    required: 'Description is required'
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }
    let businessPartnerAddformValidation = function () {
        $("#businessAddform").validate({
            rules: {
                'name': {
                    required: true
                },
                'email': {
                    required: true,
                    email: true,
                    pattern: /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/,
                },
                'phone': {
                    required: true
                },
                'address': {
                    required: true
                }

            },
            messages: {
                'name': {
                    required: 'Name is required'
                },
                'email': {
                    required: 'Email is required'
                },
                'phone': {
                    required: 'Phone is required'
                },
                'address': {
                    required: 'Address is required'
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }
    let cardplanAddformValidation = function () {
        $("#templateplanAddform").validate({
            rules: {
                'plan_name': {
                    required: true
                },
                'guest_limit': {
                    required: true,
                },
                'price_per_guest': {
                    required: true
                },
                'price': {
                    required: true
                }

            },
            messages: {
                'plan_name': {
                    required: 'Plan Name is required'
                },
                'guest_limit': {
                    required: 'Guest  is required'
                },
                'price_per_guest': {
                    required: 'Per Guest price is required'
                },
                'price': {
                    required: 'Price is required'
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }
    let cardplanEditformValidation = function () {
        $("#template-plan-Edit-frm").validate({
            rules: {
                'plan_name': {
                    required: true
                },
                'guest_limit': {
                    required: true,
                },
                'price_per_guest': {
                    required: true
                },
                'price': {
                    required: true
                }

            },
            messages: {
                'plan_name': {
                    required: 'Plan Name is required'
                },
                'guest_limit': {
                    required: 'Guest  is required'
                },
                'price_per_guest': {
                    required: 'Per Guest price is required'
                },
                'price': {
                    required: 'Price is required'
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }
    let rolepermissionEditformValidation = function () {
        $("#role-permission-edit-frm").validate({
            rules: {
                'role': {
                    required: true
                },
                'permissionall': {
                    required: true
                }

            },
            messages: {
                'role': {
                    required: 'Please selcet a role'
                },
                'permissionall': {
                    required: 'Please selcet a permissions'
                }
            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }
    let sealEditformValidation = function () {
        $("#seal-Edit-frm").validate({
            rules: {
                'image': {
                    required: true
                },

            },
            messages: {
                'image': {
                    required: 'Please selcet a Image'
                }

            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }
    let sealAddformValidation = function () {
        $("#seal-Add-form").validate({
            rules: {
                'image': {
                    required: true
                },

            },
            messages: {
                'image': {
                    required: 'Please selcet a Image'
                }

            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }



    let giftCardAddformValidation = function () {
        $("#gift-card-Add-form").validate({
            rules: {
                'image': {
                    required: true
                },
                'url': {
                    required: true
                },
            },
            messages: {
                'image': {
                    required: 'Please select a Image'
                },
                'url': {
                    required: 'Gift card URL is required'
                },

            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }


    let giftCardEditformValidation = function () {
        $("#gift-card-Edit-form").validate({
            rules: {
                'url': {
                    required: true
                },
            },
            messages: {
                'url': {
                    required: 'Gift card URL is required'
                },

            },
            invalidHandler: function (event, validator) {
                allow_to_navigate = false;
            },
            submitHandler: function (form) {
                allow_to_navigate = true;
                $(".app-content, nav, .main-menu").css("filter", "blur(5px)");
                $('#gif').css('visibility', 'visible');
                form[0].submit();
            }
        });
    }


    return {
        init: function () {
            addNewUserValidation();
            adminAcntFrmValidation();
            adminChangePasswordValidation();
            formChangePasswordValidation();
            addNewCmsValidation();
            settingsformValidation();
            addLeadsFormValidation();
            addMemberFormValidation();
            editUserFormValidation();
            categoryAddformValidation();
            cardtemplateAddformValidation();
            cardtemplateEditformValidation();
            aboutUsEditformValidation();
            faqAddformValidation();
            faqEditformValidation();
            faqCmsAddformValidation();
            faqCmsEditformValidation();
            businessPartnerAddformValidation();
            cardplanAddformValidation();
            cardplanEditformValidation();
            rolepermissionEditformValidation();
            sealAddformValidation();
            sealEditformValidation();
            giftCardAddformValidation();
            giftCardEditformValidation();

        }
    };
}();


(function ($) {
    $.each($.validator.methods, function (key, value) {
        $.validator.methods[key] = function () {
            if (arguments.length > 0) {
                arguments[0] = $.trim(arguments[0]);
            }

            return value.apply(this, arguments);
        };
    });
}(jQuery));
$.validator.addMethod("customMinLength", function (value, element, params) {
    return value.replace(/\s/g, '').length >= params;
}, jQuery.validator.format("Please enter at least {0} characters excluding spaces."));

// Form Validation Initialize
$(document).ready(function () {
    FormControls.init();

    // Handle Dirty Form
    // $('form').on('change', function() {
    //     allow_to_navigate = false;
    //     // $(this).find("button[type='reset']").prop('disabled', false);
    //     $(this).find("button[type='submit']").prop('disabled', false);
    // });

    // $("button[type='reset']").on("click", function() {
    //     allow_to_navigate = true;
    //     // $("button[type='reset']").prop('disabled', true);
    //     $("button[type='submit']").prop('disabled', true);
    // });

    // if ($(document).find("form").length) {
    //     // $("button[type='submit']").prop('disabled', true);
    //     let current__active_menu = $('li.active');
    //     $('li').on('click', function () {
    //         if (!allow_to_navigate) {
    //             setTimeout(function () {
    //                 $('li').removeClass('active');
    //                 if ($(current__active_menu).length) {
    //                     for (let i=0;i<$(current__active_menu).length;i++) {
    //                         $($(current__active_menu)[i]).addClass('active');
    //                     }
    //                 }
    //             }, 10);
    //         }
    //     });

    //     $('form').submit(function(){
    //         allow_to_navigate = true;
    //     });
    // }
});

