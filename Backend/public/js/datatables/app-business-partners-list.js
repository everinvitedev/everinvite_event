$(function () {
    ('use strict');

    var dtUserTable = $('.user-list-table'),
        select = $('.select2'),
        statusObj = {
            'Active': { title: 'Active', class: 'badge-light-success' },
            'Inactive': { title: 'Inactive', class: 'badge-light-secondary' }
        };

    select.each(function () {
        var $this = $(this);
        $this.wrap('<div class="position-relative"></div>');
        $this.select2({
            // the following code is used to disable x-scrollbar when click in select input and
            // take 100% width in responsive also
            dropdownAutoWidth: true,
            width: '100%',
            dropdownParent: $this.parent()
        });
    });

    // Users List datatable
    if (dtUserTable.length) {
        dtUserTable.on('processing.dt', function () {
            let times = $('.calc-time-diff');
            if (times.length) {
                times.each(function () {
                    let currentHTML = $(this).html();
                    if (currentHTML) {
                        let hasUpdated = /updated/i.test(currentHTML);
                        let shownTime = currentHTML.replace('Updated', '').trim();
                        let oldtime = new Date(moment(shownTime, 'dddd, Do of MMMM, YYYY - hh:mm A (Z)').format());
                        calcTime($(this), oldtime, hasUpdated);
                    }
                });
            }
        }).DataTable({
            paging: true,
            sorting: true,
            serverSide: true,
            ajax: {
                url: `${window.location.protocol}//${window.location.host}/business-partners/getall/approved`,
                method: 'post',
                dataFilter: function (data) {
                    var json = JSON.parse(data);
                    json.recordsTotal = json.data.recordsTotal;
                    json.recordsFiltered = json.data.recordsFiltered;
                    json.data = json.data.data;
                    return JSON.stringify(json);
                }
            },
            columns: [
                // columns according to JSON
                { data: '' },
                { data: 'name' },
                { data: 'email' },
                { data: 'phone' },
                { data: 'promo_code' },
                { data: 'validity_end_date' },
                { data: 'status' }
            ],
            columnDefs: [
                {
                    className: 'control',
                    orderable: false,
                    searchable: false,
                    responsivePriority: 2,
                    targets: 0,
                    render: function (data, type, full, meta) {
                        return '';
                    }
                },
                {
                    targets: 1,
                    orderable: false,
                    searchable: true,
                    width: 180,
                    render: function (data, type, full, meta) {
                        var $name = full['name'];

                        return $name;
                    }
                },
                {
                    targets: 2,
                    orderable: false,
                    searchable: true,
                    width: 200,
                    render: function (data, type, full, meta) {
                        var $email = full['email'];

                        return $email;
                    }
                },
                {
                    targets: 3,
                    orderable: false,
                    searchable: true,
                    width: 120,
                    render: function (data, type, full, meta) {
                        var $phone = full['phone'];
                        return $phone;
                    }
                },
                {
                    targets: 4,
                    orderable: false,
                    searchable: true,
                    width: 100,
                    render: function (data, type, full, meta) {
                        var $promo_code = full['promo_code'] ? full['promo_code'] : 'N/A';

                        return $promo_code;
                    }
                },
                {
                    targets: 5,
                    orderable: false,
                    searchable: true,
                    width: 130,
                    render: function (data, type, full, meta) {
                        var $validity_end_date = full['validity_end_date'] ? full['validity_end_date'] : 'N/A';
                        return `<span class="validityEndDateUpdate cursor-pointer text-primary" 
                                    data-id="${full['_id']}" 
                                    data-date="${$validity_end_date}">
                                    ${$validity_end_date}
                                </span>`;
                    }
                },
                {
                    targets: 6,
                    orderable: false,
                    searchable: true,
                    render: function (data, type, full, meta) {
                        var $status = full['status'];
                        return (
                            '<span class="badge rounded-pill userStatusUpdate cursor-pointer ' +
                            statusObj[$status].class +
                            '" text-capitalized data-status="' + $status + '" data-id="' + full['_id'] + '">' +
                            statusObj[$status].title +
                            '</span>'
                        );
                    }
                },
                // {
                //     // Actions
                //     targets: -1,
                //     title: 'Actions',
                //     orderable: false,
                //     searchable: false,
                //     render: function (data, type, full, meta) {
                //         return (
                //             '<div class="btn-group">' +
                //             '<a class="btn btn-sm dropdown-toggle hide-arrow" data-bs-toggle="dropdown">' +
                //             feather.icons['more-vertical'].toSvg({ class: 'font-small-4' }) +
                //             '</a>' +
                //             '<div class="dropdown-menu dropdown-menu-end">' +
                //             '<a href="' + window.location.protocol + '//' + window.location.host + '/business-partners/edit/' + full["_id"] + '" class="dropdown-item">' +
                //             feather.icons['edit'].toSvg({ class: 'font-small-4 me-50' }) +
                //             'Edit</a>' +
                //             '<a href="javascript:;" id="del-' + full["_id"] + '" class="dropdown-item delete-record deleteUser">' +
                //             feather.icons['trash-2'].toSvg({ class: 'font-small-4 me-50' }) +
                //             'Delete</a></div>' +
                //             '</div>' +
                //             '</div>'
                //         );
                //     }
                // }
            ],
            order: [[1, 'asc']],
            dom:
                '<"d-flex justify-content-between align-items-center header-actions mx-2 row mt-75"' +
                '<"col-sm-12 col-lg-4 d-flex justify-content-center justify-content-lg-start" l>' +
                '<"col-sm-12 col-lg-8 ps-xl-75 ps-0"<"dt-action-buttons d-flex align-items-center justify-content-center justify-content-lg-end flex-lg-nowrap flex-wrap"<"me-1"f>B>>' +
                '>t' +
                '<"d-flex justify-content-between mx-2 row mb-1"' +
                '<"col-sm-12 col-md-6"i>' +
                '<"col-sm-12 col-md-6"p>' +
                '>',
            language: {
                sLengthMenu: 'Show _MENU_',
                search: 'Search',
                searchPlaceholder: 'Search..',
                "zeroRecords": "No data Found",
                "processing": 'Loading',
                paginate: {
                    // remove previous & next text from pagination
                    // previous: '&nbsp;',
                    // next: '&nbsp;'
                }
            },
            // Buttons with Dropdown
            buttons: [
            ],
            // For responsive popup
            responsive: {
                details: {
                    display: $.fn.dataTable.Responsive.display.modal({
                        header: function (row) {
                            var data = row.data();
                            return 'Details of ' + data['title'];
                        }
                    }),
                    type: 'column',
                    renderer: function (api, rowIdx, columns) {
                        var data = $.map(columns, function (col, i) {
                            return col.columnIndex !== 6 // ? Do not show row in modal popup if title is blank (for check box)
                                ? '<tr data-dt-row="' +
                                col.rowIdx +
                                '" data-dt-column="' +
                                col.columnIndex +
                                '">' +
                                '<td>' +
                                col.title +
                                ':' +
                                '</td> ' +
                                '<td>' +
                                col.data +
                                '</td>' +
                                '</tr>'
                                : '';
                        }).join('');
                        return data ? $('<table class="table"/>').append('<tbody>' + data + '</tbody>') : false;
                    }
                }
            },
            initComplete: function () {
                // Adding status filter once table initialized
                this.api()
                    .columns(6)
                    .every(function () {
                        let column = this;
                        $('#StatusDropdown').select2();
                        $('#StatusDropdown').ready(function () {
                            let val = $.fn.dataTable.util.escapeRegex($('#StatusDropdown').val());
                            column.search(val ? val : '', false, false).draw();
                        });
                        $('#StatusDropdown').on('change', function () {
                            let val = $.fn.dataTable.util.escapeRegex($(this).val());
                            column.search(val ? val : '', false, false).draw();
                        });
                    });

            }
        });
    }

    // $(document).on('click', '.add-new-business-partners', function () {
    //     window.location.href = `${window.location.protocol}//${window.location.host}/business-partners/create`;
    // });

    $(document).on('click', '.userStatusUpdate', function () {
        var elemID = $(this).data('id');
        var status = $(this).data('status');
        var inputs = new Promise((resolve, reject) => {
            setTimeout(() => {
                if (status === "Active") {
                    let options = {
                        "Active": "Active",
                        // "Inactive": "Inactive",
                        // "Banned": "Banned"
                    }
                    return resolve(options);
                } else {
                    let options = {
                        "Inactive": "Inactive",
                        "Active": "Active",
                        // "Banned": "Banned"
                    }
                    return resolve(options);
                }
            }, 200);
        });
        swal.fire({
            title: 'Are you sure?',
            type: 'warning',
            input: 'select',
            inputOptions: inputs,
            showCancelButton: true,
            confirmButtonText: 'Yes, change it!',
            cancelButtonText: 'No, cancel!',
            reverseButtons: true
        }).then(function (result) {
            if (result.value) {
                window.location.href = `${window.location.protocol}//${window.location.host}/business-partners/status-change/${elemID}?status=${result.value}`;
            }
        });
    });

    $(document).on('click', '.deleteUser', function () {
        var elemID = $(this).attr('id').replace('del-', '');
        swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            type: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'No, cancel!',
            reverseButtons: true
        }).then(function (result) {
            if (result.value) {
                window.location.href = `${location.protocol}//${window.location.host}/business-partners/delete/${elemID}`;
            }
        });
    });


});


function calcTime(item, time, hasUpdated) {
    if (moment(time).isSameOrBefore(moment().subtract(23, 'hours'))) {
        if (hasUpdated) {
            $(item).html(`Updated ${moment(time).format('dddd, Do [of] MMMM, YYYY - hh:mm A (Z)')}`);
        } else {
            $(item).html(`${moment(time).format('dddd, Do [of] MMMM, YYYY - hh:mm A (Z)')}`);
        }
    } else {
        setInterval(function () {
            if (hasUpdated) {
                $(item).html(`Updated ${moment(time).fromNow()}`);
            } else {
                $(item).html(`${moment(time).fromNow()}`);
            }
        }, 1000);
    }

}


// Open Date Picker in SweetAlert
$(document).on('click', '.validityEndDateUpdate', function () {
    var elemID = $(this).data('id');
    var currentDate = $(this).data('date') !== 'N/A' ? $(this).data('date') : '';

    swal.fire({
        title: 'Select Validity End Date',
        html: '<input type="text" id="validityDatePicker" class="swal2-input" placeholder="YYYY-MM-DD">',
        showCancelButton: true,
        confirmButtonText: 'Submit',
        cancelButtonText: 'Cancel',
        didOpen: function () {
            flatpickr("#validityDatePicker", {
                dateFormat: "Y-m-d",
                minDate: "today",
                defaultDate: currentDate
            });
        }
    }).then((result) => {
        if (result.isConfirmed) {
            let selectedDate = $('#validityDatePicker').val();
            if (selectedDate) {
                updateValidityEndDate(elemID, selectedDate);
            }
        }
    });
});


// Update Validity End Date
function updateValidityEndDate(Id, newDate) {

    Swal.fire({
        title: "Updating...",
        text: "Please wait while we update the validity end date.",
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });

    $.ajax({
        url: `${window.location.protocol}//${window.location.host}/business-partners/update/expiry`,
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify({ '_id': Id, 'validity_end_date': newDate }),
        success: function () {
            Swal.fire({
                title: "Updated!",
                text: "Validity End Date has been updated.",
                icon: "success"
            }).then(() => {
                $('.user-list-table').DataTable().ajax.reload(); 
            });
        },
        error: function () {
            Swal.fire({
                title: "Error!",
                text: "Something went wrong.",
                icon: "error"
            });
        }
    });
}

