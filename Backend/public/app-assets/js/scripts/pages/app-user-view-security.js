$(function () {
  'use strict';
  var formChangePassword = $('#formChangePassword');

  if (formChangePassword.length) {
    formChangePassword.validate({
      rules: {
        newPassword: {
          required: true,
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
          pattern: "Please Enter at least 8 characters requirements",
          minlength: 'Enter at least 8 characters'
        },
        confirmPassword: {
          required: 'Please confirm new password',
          minlength: 'Please Enter at least 8 characters requirements',
          equalTo: 'The password and its confirm are not the same'
        }
      }
    });
  }
});