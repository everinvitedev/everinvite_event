"use strict";
class Repo {
  constructor(Model) {
    this.Model = Model;
  }

  async getById(id) {
    try {
      let record = await this.Model.findById(id).lean().exec();

      if (!record) {
        return null;
      }
      return record;
    } catch (e) {
      throw e;
    }
  }

  async getByField(params) {
    try {
      let record = await this.Model.findOne(params).exec();

      if (!record) {
        return null;
      }
      return record;
    } catch (e) {
      throw e;
    }
  }

  async getAllByField(params, sort = { _id: -1 }) {
    try {
      let record = await this.Model.find(params).sort(sort).exec();

      if (!record) {
        return null;
      }
      return record;
    } catch (e) {
      throw e;
    }
  }

  async getAllByFieldWithSortAndLimit(params, sort, limit) {
    try {
      let datas = await this.Model.find(params).sort(sort).limit(limit).exec();
      return datas;
    } catch (e) {
      throw e;
    }
  }

  async getAllByFieldWithSort(params, sort, limit) {
    try {
      let datas = await this.Model.find(params).sort(sort).exec();
      return datas;
    } catch (e) {
      throw e;
    }
  }

  async getDistinctDocument(field, params) {
    try {
      let datas = await this.Model.distinct(field, params);
      if (!datas) {
        return null;
      }
      return datas;
    } catch (e) {
      return e;
    }
  }

  async save(data) {
    try {
      let save = await this.Model.create(data);
      if (!save) {
        return null;
      }
      return save;
    } catch (e) {
      throw e;
    }
  }

  async saveMany(data) {
    try {
      let save = await this.Model.insertMany(data);
      if (save.length == 0) {
        return [];
      }
      return save;
    } catch (e) {
      throw e;
    }
  }

  // async saveMany(data){
  //     try {
  //       let save = await this.Model.insertMany(data, { ordered: false, });
  //       if (!save) {
  //         return null;
  //       }
  //       return save;
  //     } catch (e) {
  //       if (!e.code == 11000) {
  //         throw e;
  //       }
  //     }
  //   }

  async getDocumentCount(params) {
    try {
      let recordCount = await this.Model.countDocuments(params);
      if (!recordCount) {
        return 0;
      }
      return recordCount;
    } catch (e) {
      throw e;
    }
  }

  async delete(id) {
    try {
      let record = await this.Model.findById(id);
      if (record) {
        let recordDelete = await this.Model.findByIdAndUpdate(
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
  }

  async remove(id) {
    try {
      let datas = await this.Model.findById(id);
      if (datas) {
        let dataDelete = await this.Model.deleteOne({
          _id: id,
        }).exec();
        return dataDelete;
      } else {
        return null;
      }
    } catch (e) {
      throw e;
    }
  }
  async deleteMany(ids) {
    try {
      if (!Array.isArray(ids) || ids.length === 0) {
        return null;
      }
      let deleted = await this.Model.deleteMany({ _id: { $in: ids } }).exec();

      if (deleted.deletedCount === 0) {
        return null;
      }

      return deleted;
    } catch (e) {
      throw e;
    }
  }
  async bulkRemove(params) {
    try {
      await this.Model.deleteMany(params);
      return true;
    } catch (e) {
      return e;
    }
  }

  async updateById(id, data) {
    try {
      let record = await this.Model.findByIdAndUpdate(id, data, {
        new: true,
      });
      if (!record) {
        return null;
      }
      return record;
    } catch (e) {
      throw e;
    }
  }

  async deleteByField(field, fieldValue) {
    //todo: Implement delete by field
  }

  async updateByField(param, data) {
    try {
      let record = await this.Model.updateOne(param, data, {
        new: true,
      });
      if (!record) {
        return null;
      }
      return record;
    } catch (e) {
      throw e;
    }
  }

  async getByFieldLast(params) {
    try {
      let course = await this.Model.find(params)
        .sort({ updatedAt: -1 })
        .limit(1);
      if (!course) {
        return null;
      }
      return course;
    } catch (e) {
      return e;
    }
  }

  async updateAllByField(params, data) {
    try {
      let datas = await this.Model.updateMany(params, data, { new: true });
      if (!datas) {
        return null;
      }
      return datas;
    } catch (e) {
      return e;
    }
  }

  filteredServicesOnMiles = async (reqLatitude, reqLongitude) => {
    try {
      var aggregate = await this.Model.aggregate([
        {
          $match: {
            status: "Active",
            isDeleted: false,
          },
        },
        {
          $addFields: {
            latitude: { $toDouble: "$latitude" },
            longitude: { $toDouble: "$longitude" },
            reqLatitude: { $toDouble: reqLatitude },
            reqLongitude: { $toDouble: reqLongitude },
          },
        },
        {
          $addFields: {
            radiansLat1: { $degreesToRadians: "$latitude" },
            radiansLat2: { $degreesToRadians: "$reqLatitude" },
            radiansDeltaLat: {
              $degreesToRadians: { $subtract: ["$reqLatitude", "$latitude"] },
            },
            radiansDeltaLon: {
              $degreesToRadians: { $subtract: ["$reqLongitude", "$longitude"] },
            },
          },
        },
        {
          $addFields: {
            a: {
              $add: [
                { $multiply: ["$radiansDeltaLat", "$radiansDeltaLat"] },
                {
                  $multiply: [
                    { $cos: "$radiansLat1" },
                    { $cos: "$radiansLat2" },
                    { $multiply: ["$radiansDeltaLon", "$radiansDeltaLon"] },
                  ],
                },
              ],
            },
          },
        },
        {
          $addFields: {
            distance: {
              $multiply: [
                6371 * 0.621371, // Earth's radius in kilometers
                { $sqrt: "$a" },
              ],
            },
          },
        },
        {
          $project: {
            distance: 1,
            _id: 1,
            latitude: 1,
            longitude: 1,
            radius: 1,
            category_id: 1,
            vehicle_id: 1,
          },
        },
        {
          $match: {
            $expr: {
              $lte: ["$distance", "$radius"],
            },
          },
        },
      ]);

      return aggregate;
    } catch (e) {
      console.log(e.message);
      throw e;
    }
  };
}

module.exports = Repo;
