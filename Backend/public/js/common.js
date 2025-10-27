('use strict');
// Revoke User Access
$(document).on('click', '.revoke_access', function () {
    let location = $(this).attr('data-location');
    let path = $(this).attr('data-url');
    if (location) {
        window.location.href = window.location.protocol + '//' + window.location.host + location + (path ? '?path=' + path : '');
    }
});
// Revoke User Access

// handle-date-time start

$(document).ready(function () {
    let allDates = document.querySelectorAll('.handle-date-time');
    if (allDates) {
        allDates.forEach((item, index, parent) => {
            let dateTime = $(item).attr('data-time');
            if (dateTime) {
                let timeText = '';
                let past24HrStartTime = moment().subtract(24, 'hours');
                if (moment(past24HrStartTime).isSameOrBefore(dateTime)) {
                    timeText = moment(dateTime).fromNow();
                } else {
                    timeText = moment(dateTime).format('YYYY-MM-DD hh:mm A');
                }
                $(item).text(timeText);
            }
        });
    }

    let select2 = $('.select2'),
        accountNumberMask = $('.dt-contact'),
        accountZipCode = $('.account-zip-code'),
        accountUploadImg = $('#account-upload-img'),
        accountUploadBtn = $('#account-upload'),
        accountUserImage = $('.uploadedAvatar'),
        accountResetBtn = $('#account-reset');
    //phone
    if (accountNumberMask.length) {
        accountNumberMask.each(function () {
            new Cleave($(this), {
                phone: true,
                phoneRegionCode: 'US'
            });
        });
    }

    //zip code
    if (accountZipCode.length) {
        accountZipCode.each(function () {
            new Cleave($(this), {
                delimiter: '',
                numeral: true
            });
        });
    }

    // For all Select2
    if (select2.length) {
        select2.each(function () {
            let $this = $(this);
            $this.wrap('<div class="position-relative"></div>');
            $this.select2({
                dropdownParent: $this.parent()
            });
        });
    }


    // Update user photo on click of button

    if (accountUserImage.length) {
        resetImage = accountUserImage.attr('src');

        accountUploadBtn.on('change', function (e) {
            let reader = new FileReader();
            let files = e.target.files;

            reader.onload = function () {
                if (accountUploadImg.length) {
                    accountUploadImg.attr('src', reader.result);
                }
            };

            if (files[0].name !== resetImage.substring(resetImage.lastIndexOf('/') + 1)) {
                reader.readAsDataURL(files[0]);
                accountResetBtn.removeClass("d-none");
            } else {
                // Reset the file input by clearing its value
                accountUploadBtn.val('');
                accountResetBtn.addClass("d-none");
            }
        });

        accountResetBtn.on('click', function () {
            accountUploadBtn.val(null); // Clear the file input value
            accountUserImage.attr('src', resetImage);
            accountResetBtn.addClass("d-none");
        });
    }


    //upload image new
    let accountUploadImg2 = $('#account-upload-img2'),
        accountUploadBtn2 = $('#account-upload2'),
        accountUserImage2 = $('.uploadedAvatar2'),
        accountResetBtn2 = $('#account-reset2');
    if (accountUserImage2.length) {
        resetImage = accountUserImage2.attr('src');

        accountUploadBtn2.on('change', function (e) {
            let reader = new FileReader();
            let files = e.target.files;

            reader.onload = function () {
                if (accountUploadImg2.length) {
                    accountUploadImg2.attr('src', reader.result);
                }
            };

            if (files[0].name !== resetImage.substring(resetImage.lastIndexOf('/') + 1)) {
                reader.readAsDataURL(files[0]);
                accountResetBtn2.removeClass("d-none");
            } else {
                // Reset the file input by clearing its value
                accountUploadBtn2.val('');
                accountResetBtn2.addClass("d-none");
            }
        });

        accountResetBtn2.on('click', function () {
            accountUploadBtn2.val(null); // Clear the file input value
            accountUserImage2.attr('src', resetImage);
            accountResetBtn2.addClass("d-none");
        });
    }


    let accountUploadImg3 = $('#account-upload-img3'),
        accountUploadBtn3 = $('#account-upload3'),
        accountUserImage3 = $('.uploadedAvatar3'),
        accountResetBtn3 = $('#account-reset3');
    if (accountUserImage3.length) {
        resetImage = accountUserImage3.attr('src');

        accountUploadBtn3.on('change', function (e) {
            let reader = new FileReader();
            let files = e.target.files;

            reader.onload = function () {
                if (accountUploadImg3.length) {
                    accountUploadImg3.attr('src', reader.result);
                }
            };

            if (files[0].name !== resetImage.substring(resetImage.lastIndexOf('/') + 1)) {
                reader.readAsDataURL(files[0]);
                accountResetBtn3.removeClass("d-none");
            } else {
                // Reset the file input by clearing its value
                accountUploadBtn3.val('');
                accountResetBtn3.addClass("d-none");
            }
        });

        accountResetBtn3.on('click', function () {
            accountUploadBtn3.val(null); // Clear the file input value
            accountUserImage3.attr('src', resetImage);
            accountResetBtn3.addClass("d-none");
        });
    }

    let accountUploadImg4 = $('#account-upload-img4'),
        accountUploadBtn4 = $('#account-upload4'),
        accountUserImage4 = $('.uploadedAvatar4'),
        accountResetBtn4 = $('#account-reset4');
    if (accountUserImage4.length) {
        resetImage = accountUserImage3.attr('src');

        accountUploadBtn4.on('change', function (e) {
            let reader = new FileReader();
            let files = e.target.files;

            reader.onload = function () {
                if (accountUploadImg4.length) {
                    accountUploadImg4.attr('src', reader.result);
                }
            };

            if (files[0].name !== resetImage.substring(resetImage.lastIndexOf('/') + 1)) {
                reader.readAsDataURL(files[0]);
                accountResetBtn3.removeClass("d-none");
            } else {
                // Reset the file input by clearing its value
                accountUploadBtn4.val('');
                accountResetBtn4.addClass("d-none");
            }
        });

        accountResetBtn4.on('click', function () {
            accountUploadBtn4.val(null); // Clear the file input value
            accountUserImage4.attr('src', resetImage);
            accountResetBtn4.addClass("d-none");
        });
    }


    let accountUploadImg5 = $('#account-upload-img5'),
    accountUploadBtn5 = $('#account-upload5'),
    accountUserImage5 = $('.uploadedAvatar5'),
    accountResetBtn5 = $('#account-reset5');

if (accountUserImage5.length) {
    resetImage = accountUserImage5.attr('src');

    accountUploadBtn5.on('change', function (e) {
        let reader = new FileReader();
        let files = e.target.files;

        reader.onload = function () {
            if (accountUploadImg5.length) {
                accountUploadImg5.attr('src', reader.result);
            }
        };

        if (files[0].name !== resetImage.substring(resetImage.lastIndexOf('/') + 1)) {
            reader.readAsDataURL(files[0]);
            accountResetBtn5.removeClass("d-none");
        } else {
            // Reset the file input by clearing its value
            accountUploadBtn5.val('');
            accountResetBtn5.addClass("d-none");
        }
    });

    accountResetBtn5.on('click', function () {
        accountUploadBtn5.val(null); // Clear the file input value
        accountUserImage5.attr('src', resetImage);
        accountResetBtn5.addClass("d-none");
    });
}


let accountUploadImg6 = $('#account-upload-img6'),
    accountUploadBtn6 = $('#account-upload6'),
    accountUserImage6 = $('.uploadedAvatar6'),
    accountResetBtn6 = $('#account-reset6');

if (accountUserImage6.length) {
    resetImage = accountUserImage6.attr('src');

    accountUploadBtn6.on('change', function (e) {
        let reader = new FileReader();
        let files = e.target.files;

        reader.onload = function () {
            if (accountUploadImg6.length) {
                accountUploadImg6.attr('src', reader.result);
            }
        };

        if (files[0].name !== resetImage.substring(resetImage.lastIndexOf('/') + 1)) {
            reader.readAsDataURL(files[0]);
            accountResetBtn6.removeClass("d-none");
        } else {
            // Reset the file input by clearing its value
            accountUploadBtn6.val('');
            accountResetBtn6.addClass("d-none");
        }
    });

    accountResetBtn6.on('click', function () {
        accountUploadBtn6.val(null); // Clear the file input value
        accountUserImage6.attr('src', resetImage);
        accountResetBtn6.addClass("d-none");
    });
}




    /** Google Auto complete suggestion */
    $("#googleaddress").keypress(function () {
        $("#googleaddress").autocomplete({
            source: function (request, response) {
                let getValue = $('#googleaddress').val()?.trim();
                $.getJSON(`${window.location.protocol}//${window.location.host}/leads/google-place`, {
                    value: getValue
                }, function (data) {
                    var array = data.error ? [] : $.map(data.data, function (x) {
                        return {
                            label: x.description,
                            placeId: x.placeId
                        };
                    });
                    response(array)
                });
            },
            select: function (event, ui) {
                $.ajax({
                    method: 'GET',
                    url: `${window.location.protocol}//${window.location.host}/leads/address/detail?placeId=${ui.item.placeId}`,
                    success: function (response, status) {
                        let address = response.data.geometry;
                        let point = {
                            type: "Point",
                            coordinates: [address.location.lng, address.location.lat]
                        };
                        $('#geo_location').val(JSON.stringify(point));
                    },
                    error: function (error) {
                        console.error('error', error);
                    }
                })
            }
        });
    });

    $("#business_location").keypress(function () {
        $("#business_location").autocomplete({
            source: function (request, response) {
                $(".ui-autocomplete").css({ "z-index": 9999 });
                let getValue = $('#business_location').val()?.trim();
                //         console.log("getValue",getValue);
                // alert(getValue)

                $.getJSON(`${window.location.protocol}//${window.location.host}/leads/google-place`, {
                    value: getValue
                }, function (data) {
                    var array = data.error ? [] : $.map(data.data, function (x) {
                        return {
                            label: x.description,
                            placeId: x.placeId
                        };
                    });
                    // console.log("array",array);
                    response(array)
                });
            },
            autoFocus: true,
            select: function (event, ui) {
                $.ajax({
                    method: 'GET',
                    url: `${window.location.protocol}//${window.location.host}/leads/address/detail?placeId=${ui.item.placeId}`,
                    success: function (response, status) {
                        let address = response.data.geometry;
                        let point = {
                            type: "Point",
                            coordinates: [address.location.lng, address.location.lat]
                        };
                        $('#location').val(JSON.stringify(point));
                    },
                    error: function (error) {
                        console.error('error', error);
                    }
                })
            }
        });
    });



    $('#category_id').change(function () {
        let selectedVal = $(this).val(); 
        if (!selectedVal) return;
    
        let [categoryId, slug] = selectedVal.split('/');
    
        var apiBaseURL = `${window.location.origin}`;
        $.ajax({
            type: 'get',
            url: apiBaseURL + '/sub_category/under/category/' + categoryId,
            dataType: 'json',
            success: function (result) {
                $('#subcategory_id').html('<option value="">Select Sub Categories</option>');
                $.each(result.data, function (key, value) {
                    $("#subcategory_id").append('<option value="' + value._id + '">' + value.title + '</option>');
                });
            }
        });
    });
    

});

/** Profile picture remove */
function removeProfileImg(Img, userId, url) {
    swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this! If you click the Yes button, the profile image will be permanently deleted",
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'No, cancel!',
        reverseButtons: true
    }).then(function (result) {
        if (result.value) {
            var apiBaseURL = `${window.location.origin}`;
            let apiUrl = `${apiBaseURL}/profile/image/delete`
            var redirectUrl = `${apiBaseURL}/${url}`
            $.ajax({
                type: 'POST',
                url: apiUrl,
                data: { image: Img, userId: userId },
                success: function (suc_data) {
                    if (suc_data.data = "success") {
                        window.location.assign(redirectUrl);
                    }
                },
                timeout: 2000,
                error: function (error) {
                    console.error('Error removing image', error, error.message);
                }
            });
        }
    });
}
// handle-date-time ends



function uploadFile(itemNumber) {
    const noImage = '/uploads/noImage.png';
    const accountUploadImg10 = $('#account-upload-img-' + itemNumber);
    const accountUploadBtn10 = $('#account-upload-' + itemNumber);
    const accountResetBtn10 = $('#account-reset-' + itemNumber);
    const accountLink10 = $('#account-link-' + itemNumber)
    if (accountUploadImg10) {
        accountUploadBtn10.on('change', function (e) {
            const reader = new FileReader();
            const files = e.target.files;
            reader.onload = function () {

                const img = $('<img id="account-upload-img-' + itemNumber + '" class="uploadedAvatar-img rounded me-50" alt="Image" style="max-width: 100px; max-height: 100px;">');
                img.attr('src', reader.result);
                accountUploadImg10.replaceWith(img);
                accountLink10.attr('href', '#')
            };
            reader.readAsDataURL(files[0]);
            accountResetBtn10.removeClass("d-none");
        });

        accountResetBtn.on('click', function () {
            alert('dd')
            accountUploadImg1.attr('src', noImage);
            accountResetBtn.addClass("d-none");
        });
    }
}



function resetImg(itemNumber) {
    const img = $('<img id="account-upload-img-' + itemNumber + '" src="/uploads/noImage.png" class="uploadedAvatar-img rounded me-50" alt="Image" style="max-width: 100px; max-height: 100px;">');
    noImage = '/uploads/noImage.png';
    accountUploadImg1 = $('#account-upload-img-' + itemNumber),
        accountUploadBtn1 = $('#account-upload-' + itemNumber),
        accountResetBtn = $('#account-reset-' + itemNumber);
    accountVideo = $('#account-upload-video-' + itemNumber);
    accountUploadImg1.replaceWith(img)
    // accountUploadImg1.attr('src', noImage);
    accountUploadBtn1.attr("type", "text");
    accountResetBtn.addClass("d-none");
    accountUploadBtn1.attr("type", "file");
}



