$(function () {
  ('use strict');

  var dtUserTable = $('.faq-list-table'),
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
        url: `${window.location.protocol}//${window.location.host}/payment/getall`,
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
        { data: 'user_id' },
        { data: 'subscription_type' }, 
        { data: 'amount' },
        { data: 'payment_status' },
        { data: 'payment_methode' },
        // { data: '' }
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
          // User Question
          targets: 1,
          orderable: true,
          searchable: true,
          render: function (data, type, full, meta) {
            var $User = full['user_id'];
            return [$User]
          }
        },
        {
          // User Question
          targets: 2,
          orderable: true,
          searchable: true,
          render: function (data, type, full, meta) {
            var $User = full['subscription_type'];
            return [$User]
          }
        },
        {
          // User Question
          targets: 3,
          orderable: true,
          searchable: true,
          render: function (data, type, full, meta) {
            var $User = full['amount'];
            return [$User]
          }
        },
        {
          // User Question
          targets: 4,
          orderable: true,
          searchable: true,
          render: function (data, type, full, meta) {
            var $User = full['payment_methode'];
            return [$User]
          }
        },
        {
          // User Question
          targets: 5,
          orderable: true,
          searchable: true,
          render: function (data, type, full, meta) {
            var $User = full['payment_status'];
            return [$User]
          }
        },
        //   // User Status
        //   targets: 3,
        //   orderable: false,
        //   searchable: true,
        //   render: function (data, type, full, meta) {
        //     var $status = full['status'];
        //     return (
        //       '<span class="badge rounded-pill faqStatusUpdate cursor-pointer ' +
        //       statusObj[$status].class +
        //       '" text-capitalized data-status="' + $status + '" data-id="' + full['_id'] + '">' +
        //       statusObj[$status].title +
        //       '</span>'
        //     );
        //   }
        // },
        // {
        //   // Actions
        //   targets: -1,
        //   title: 'Actions',
        //   orderable: false,
        //   searchable: false,
        //   render: function (data, type, full, meta) {
        //     return (
        //       '<div class="btn-group">' +
        //       '<a class="btn btn-sm dropdown-toggle hide-arrow" data-bs-toggle="dropdown">' +
        //       feather.icons['more-vertical'].toSvg({ class: 'font-small-4' }) +
        //       '</a>' +
        //       '<div class="dropdown-menu dropdown-menu-end">' +
        //       '<a href="' + window.location.protocol + '//' + window.location.host + '/payment/edit/' + full["_id"] + '" class="dropdown-item">' +
        //       feather.icons['file-text'].toSvg({ class: 'font-small-4 me-50' }) +
        //       'Edit</a>' +
        //       '<a href="javascript:;" id="del-' + full["_id"] + '" class="dropdown-item delete-record deletefaq">' +
        //       feather.icons['trash-2'].toSvg({ class: 'font-small-4 me-50' }) +
        //       'Delete</a>' +
        //       '</div>' +
        //       '</div>'
        //     );
        //   }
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
        // Add New Button
        // {
        //   text: 'Add New',
        //   className: 'add-new-language btn btn-primary btn btn-primary',
        //   attr: {
        //     'data-bs-toggle': 'modal',
        //     'data-bs-target': '#payment-modals-slide-in'
        //   },
        //   init: function (api, node, config) {
        //     $(node).removeClass('btn-secondary');
        //   }
        // }
      ],
      // For responsive popup
      responsive: {
        details: {
          display: $.fn.dataTable.Responsive.display.modal({
            header: function (row) {
              var data = row.data();
              return 'Details of ' + data['fullName'];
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
          .columns(2)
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

  $(document).on('click', '.add-new-language', function () {
    window.location.href = `${window.location.protocol}//${window.location.host}/payment/create`;});

  $(document).on('click', '.faqStatusUpdate', function () {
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
      input: 'select',
      inputOptions: inputs,
      showCancelButton: true,
      confirmButtonText: 'Yes, change it!',
      cancelButtonText: 'No, cancel!',
      reverseButtons: true
    }).then(function (result) {
      if (result.value) {
        window.location.href = `${window.location.protocol}//${window.location.host}/payment/status-change/${elemID}?status=${result.value}`;
      }
    });
  });

  $(document).on('click', '.deletefaq', function () {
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
        window.location.href = `${location.protocol}//${window.location.host}/payment/delete/${elemID}`;
      }
    });
  });

  $(document).on('click', '.edit-payment-modal', function () {
    let elemID = $(this).data('id').replace('edit-', ''),
      answer = $(this).data('answer'),
      question = $(this).data('question');
      
    $('input#question').val(question);
    $('textarea#answer').val(answer);
    $('#id').val(elemID);
  });

});

function convertBinaryToString(str) {
  return str.split(" ").map(function (elem) {
    return String.fromCharCode(parseInt(elem, 2));
  }).join("")
}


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