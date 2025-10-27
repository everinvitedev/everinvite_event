const mongoose = require("mongoose");
const ErrorLog = require("error_log/models/error_log.model");
const perPage = config.PAGINATION_PERPAGE;

const ErrorLogRepository = {
  getAll: async (req) => {
    try {
      var conditions = {};
      var and_clauses = [];
      and_clauses.push({
        isDeleted: false
      });

      var sortOperator = {
        $sort: {},
      };

      if (_.isObject(req.body)) {
        if (_.has(req.body, "keyword") && req.body.keyword.trim() != "") {
          and_clauses.push({
            $or: [
              { title: { $regex: req.body.keyword.trim(), $options: "i" } },
              { category: { $regex: req.body.keyword.trim(), $options: "i" } }
            ],
          });
        }
        if (_.has(req.body, "status") && (req.body.status.trim() == "Active" || req.body.status.trim() == "Inactive")) {
          and_clauses.push({
            status: req.body.status,
          });
        }

        if (_.has(req.body, "start_date") && req.body.start_date.trim() != "") {
          and_clauses.push({
            createdAt: { $gte: new Date(req.body.start_date) },
          });
        }

        if (_.has(req.body, "end_date") && req.body.end_date.trim() != "") {
          and_clauses.push({
            createdAt: { $lte: new Date(req.body.end_date) },
          });
        }

        if (_.has(req.body, "sort_by")) {
          var sortField = req.body.sort_by;
          if (req.body.sort_order == "desc") {
            var sortOrder = -1;
          } else if (req.body.sort_order == "asc") {
            var sortOrder = 1;
          }
          sortOperator["$sort"][sortField] = sortOrder;
        } else {
          sortOperator["$sort"]["_id"] = -1;
        }
      }

      conditions["$and"] = and_clauses;

      var aggregate = ErrorLog.aggregate([
        {
          $lookup: {
            from: "users",
            localField: "user_id",
            foreignField: "_id",
            as: "user_info",
          },
        },
        {
          $unwind: {
            path: "$user_info",
            preserveNullAndEmptyArrays: true,
          },
        },

        {
          $lookup: {
            from: "roles",
            localField: "user_info.role",
            foreignField: "_id",
            as: "role_info",
          },
        },
        {
          $unwind: {
            path: "$role_info",
            preserveNullAndEmptyArrays: true,
          },
        },

        {
          $match: conditions,
        },
        sortOperator,
      ]);

      var options = {
        page: req.body.page,
        limit: req.body.per_page,
      };
      let allRecord = await ErrorLog.aggregatePaginate(aggregate, options);

      return allRecord;
    } catch (e) {
      throw e;
    }
  },

  getById: async (id) => {
    let record = await ErrorLog.findById(id).lean().exec();
    try {
      if (!record) {
        return null;
      }
      return record;
    } catch (e) {
      throw e;
    }
  },

  getByField: async (params) => {

    let record = await ErrorLog.findOne(params).exec();
    try {
      if (!record) {
        return null;
      }
      return record;
    } catch (e) {
      throw e;
    }
  },

  getAllByField: async (params) => {
    let record = await ErrorLog.find(params).populate("title").sort({ title: 1 }).exec();
    try {
      if (!record) {
        return null;
      }
      return record;
    } catch (e) {
      throw e;
    }
  },

  save: async (data) => {
    try {
      let save = await ErrorLog.create(data);
      if (!save) {
        return null;
      }
      return save;
    } catch (e) {
      return e;
    }
  },

  getDocumentCount: async (params) => {
    try {
      let recordCount = await ErrorLog.countDocuments(params);
      if (!recordCount) {
        return 0;
      }
      return recordCount;
    } catch (e) {
      return e;
    }
  },

  delete: async (id) => {
    try {
      let record = await ErrorLog.findById(id);
      if (record) {
        let recordDelete = await ErrorLog.findByIdAndUpdate(
          id,
          {
            isDeleted: true,
          },
          {
            new: true,
          }
        );
        if (!recordDelete) {
          return null;
        }
        return recordDelete;
      }
    } catch (e) {
      throw e;
    }
  },

  updateById: async (id, data) => {
    try {
      let record = await ErrorLog.findByIdAndUpdate(id, data, {
        new: true,
      });
      if (!record) {
        return null;
      }
      return record;
    } catch (e) {
      return e;
    }
  },

  updateByField: async (field, fieldValue, data) => {
    //todo: update by field
  },
};

module.exports = ErrorLogRepository;
