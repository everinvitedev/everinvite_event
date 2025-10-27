$(function () {
    ('use strict');

    var dtUserTable = $('.user-list-table'),
        select = $('.select2'),
        statusObj = {
            'Active': { title: 'Active', class: 'badge-light-success' },
            'Inactive': { title: 'Inactive', class: 'badge-light-secondary' }
        },
        leadStatusObj = {
            'New Lead': { title: 'New Lead', class: 'badge-light-info' },
            'Quote Sent': { title: 'Quote Sent', class: 'badge-light-warning' },
            'Job Won': { title: 'Job Won', class: 'badge-light-success' },
            'Job Lost': { title: 'Job Lost', class: 'badge-light-danger' },
            'Call Back': { title: 'Call Back', class: 'badge-light-primary' }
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
                url: `${window.location.protocol}//${window.location.host}/leads/getall`,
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
                { data: 'title' },
                { data: 'lead_date' },
                { data: 'lead_status' },
                { data: 'status' },
                { data: '' }
            ],
            columnDefs: [
                {
                    // For Responsive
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
                    title: 'Title',
                    sortable: false,
                },
                {
                    targets: 2,
                    title: 'Lead Date',
                    sortable: false,
                    render: function (data, type, full, meta) {
                        return moment(full['lead_date']).format('LLL')
                    }
                },
                {
                    targets: 3,
                    title: 'Lead Status',
                    orderable: false,
                    searchable: true,
                    render: function (data, type, full, meta) {
                        var $status = full['lead_status'];
                        let $isArchived = full['isArchived'];
                        if($isArchived){
                            return (  '<span class="badge rounded-pill  cursor-pointer ' +
                            'badge-light-dark' +
                            '" text-capitalized data-status="' + $isArchived + '" data-id="' + full['_id'] + '">' +'Archived'
                             +
                            '</span>')
                        }else{
                            return (
                                '<span class="badge rounded-pill leadStatusUpdate cursor-pointer ' +
                                leadStatusObj[$status].class +
                                '" text-capitalized data-status="' + $status + '" data-id="' + full['_id'] + '">' +
                                leadStatusObj[$status].title +
                                '</span>'
                            );
                        }
                      
                    }
                },
                {
                    targets: 4,
                    title: 'Visibility Status',
                    orderable: false,
                    searchable: true,
                    render: function (data, type, full, meta) {
                        var $status = full['status'];
                        // console.log($status);
                        return (
                            '<span class="badge rounded-pill userStatusUpdate cursor-pointer ' +
                            statusObj[$status].class +
                            '" text-capitalized data-status="' + $status + '" data-id="' + full['_id'] + '">' +
                            statusObj[$status].title +
                            '</span>'
                        );
                    }
                },
                {
                    // Actions
                    targets: -1,
                    title: 'Actions',
                    orderable: false,
                    searchable: false,
                    render: function (data, type, full, meta) {
                        return (
                            '<div class="btn-group">' +
                            '<a class="btn btn-sm dropdown-toggle hide-arrow" data-bs-toggle="dropdown">' +
                            feather.icons['more-vertical'].toSvg({ class: 'font-small-4' }) +
                            '</a>' +
                            '<div class="dropdown-menu dropdown-menu-end">' +
                            '<a href="' + window.location.protocol + '//' + window.location.host + '/leads/edit/' + full["_id"] + '" class="dropdown-item">' +
                            feather.icons['file-text'].toSvg({ class: 'font-small-4 me-50' }) +
                            'Edit</a>' +
                            '<a href="javascript:;" id="del-' + full["_id"] + '" class="dropdown-item delete-record deleteUser">' +
                            feather.icons['trash-2'].toSvg({ class: 'font-small-4 me-50' }) +
                            'Delete</a></div>' +
                            '</div>' +
                            '</div>'
                        );
                    }
                }
            ],
            order: [],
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
                {
                    extend: 'collection',
                    autoClose: true,
                    className: 'btn btn-outline-secondary dropdown-toggle me-2',
                    text: feather.icons['external-link'].toSvg({ class: 'font-small-4 me-50' }) + 'Export',
                    buttons: [
                        {
                            extend: 'print',
                            text: feather.icons['printer'].toSvg({ class: 'font-small-4 me-50' }) + 'Print',
                            className: 'dropdown-item',
                            exportOptions: { columns: [1, 2, 3] }
                        },
                        {
                            extend: 'csv',
                            text: feather.icons['file-text'].toSvg({ class: 'font-small-4 me-50' }) + 'Csv',
                            className: 'dropdown-item',
                            exportOptions: { columns: [1, 2, 3] }
                        },
                        {
                            extend: 'excel',
                            text: feather.icons['file'].toSvg({ class: 'font-small-4 me-50' }) + 'Excel',
                            className: 'dropdown-item',
                            exportOptions: { columns: [1, 2, 3] }
                        },
                        {
                            extend: 'pdf',
                            text: feather.icons['clipboard'].toSvg({ class: 'font-small-4 me-50' }) + 'Pdf',
                            className: 'dropdown-item',
                            exportOptions: { columns: [1, 2, 3] }
                        },
                        {
                            extend: 'copy',
                            text: feather.icons['copy'].toSvg({ class: 'font-small-4 me-50' }) + 'Copy',
                            className: 'dropdown-item',
                            exportOptions: { columns: [1, 2, 3] }
                        }
                    ],
                    init: function (api, node, config) {
                        $(node).removeClass('btn-secondary');
                        $(node).parent().removeClass('btn-group');
                        setTimeout(function () {
                            $(node).closest('.dt-buttons').removeClass('btn-group').addClass('d-inline-flex mt-50');
                        }, 50);
                    }
                },
                // Add New Button
                {
                    text: 'Add Leads',
                    className: 'add-new btn btn-primary',
                    init: function (api, node, config) {
                        $(node).removeClass('btn-secondary');
                    }
                }
            ],
            // For responsive popup
            responsive: {
                details: {
                    display: $.fn.dataTable.Responsive.display.modal({
                        header: function (row) {
                            var data = row.data();
                            return 'Details of ' + data['full_name'];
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
                    .columns(4)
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

                    this.api()
                    .columns(3)
                    .every(function () {
                        let column = this;
                        $('#LeadsStatusDropdown').select2();
                        $('#LeadsStatusDropdown').ready(function () {
                            let val = $.fn.dataTable.util.escapeRegex($('#LeadsStatusDropdown').val());
                            column.search(val ? val : '', false, false).draw();
                        });
                        $('#LeadsStatusDropdown').on('change', function () {
                            let val = $.fn.dataTable.util.escapeRegex($(this).val());
                            column.search(val ? val : '', false, false).draw();
                        });
                    });  
            }

        });
    }

    $(document).on('click', '.add-new', function () {
        window.location.href = `${window.location.protocol}//${window.location.host}/leads/create`;
    });

    $(document).on('click', '.userStatusUpdate', function () {
        var elemID = $(this).data('id');
        var status = $(this).data('status');
        var inputs = new Promise((resolve, reject) => {
            setTimeout(() => {
                if (status === "Active") {
                    let options = {
                        "Active": "Active",
                        "Inactive": "Inactive"
                    }
                    return resolve(options);
                } else {
                    let options = {
                        "Inactive": "Inactive",
                        "Active": "Active"
                    }
                    return resolve(options);
                }
            }, 200);
        });
        swal.fire({
            title: 'Are you sure?',
            type: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, change it!',
            cancelButtonText: 'No, cancel!',
            reverseButtons: true
        }).then(function (result) {
            if (result.value) {
                window.location.href = `${window.location.protocol}//${window.location.host}/leads/status-change/${elemID}`;
            }
        });
    });

    $(document).on('click', '.leadStatusUpdate', function () {
        let elemID = $(this).data('id');
        let status = $(this).data('status');
        let inputs = new Promise((resolve, reject) => {
            setTimeout(() => {
                let options = {
                    "New Lead": "New Lead",
                    "Quote Sent": "Quote Sent",
                    "Job Won": "Job Won",
                    "Job Lost": "Job Lost",
                    "Call Back": "Call Back",
                }
                return resolve(options);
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
                window.location.href = `${window.location.protocol}//${window.location.host}/leads/lead-status-change/${elemID}?status=${result.value}`;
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
                window.location.href = `${location.protocol}//${window.location.host}/leads/delete/${elemID}`;
            }
        });
    });
});


function calcTime(item, time, hasUpdated) {
    if (moment(time).isSameOrBefore(moment().subtract(23, 'hours'))) {
        if (hasUpdated) {
            $(item).html(`Updated ${moment(time).format('dddd, Do of MMMM, YYYY - hh:mm A (Z)')}`);
        } else {
            $(item).html(`${moment(time).format('dddd, Do of MMMM, YYYY - hh:mm A (Z)')}`);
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