// Repositorio para las especialidades
const { isValidObjectId } = require("mongoose");
const Specialty = require("../models/specialty");

const create = (data) => Specialty.create(data);

const search = ({ name, area } = {}, fields = "-__v") => {
  const filter = {};
  if (name) filter.name = { $regex: name, $options: "i" };
  if (area) filter.area = area;
  return Specialty.find(filter).select(fields);
};

const findById = (id) => {
  if (!isValidObjectId(id)) return null;
  return Specialty.findById(id);
};

const existById = async (id) => {
  if (!isValidObjectId(id)) return false;
  return Specialty.exists({ _id: id });
};

const updateDurationArea = (area, durationMinutes) => {
    return Specialty.updateMany({ area }, { durationMinutes }, {runValidators: true});
};

const deleteAreaById = (area) => {
    return Specialty.deleteMany({ area });
};

const deleteById = (id) => {
    return Specialty.findByIdAndDelete(id);
}


module.exports = {
  create,
  search,
  findById,
  existById,
  updateDurationArea,
  deleteAreaById,
  deleteById
};