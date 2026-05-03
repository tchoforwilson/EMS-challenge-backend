import AppError from "../utils/appError.js";
import catchAsync from "../utils/catchAsync.js";
import APIFeatures from "../utils/apiFeatures.js";

/**
 * Create a new single data in the Table
 * @param {Object} Model -> The table on which data we are trying to create
 * @param {Array} fields -> The fields allowed when creating a new document
 */
export const createOne = (Model, ...fields) =>
  catchAsync(async (req, res, next) => {
    const doc = await Model.create(req.body, { fields });

    // SEND RESPONSE TO USER
    res.status(201).json({
      status: "success",
      data: {
        doc,
      },
    });
  });

/**
 * Get a single row from the database in a table
 * @param {Object} Model -> Query table
 * @param {Array} excludedFields -> fields to be excluded during query
 * @returns Object
 */
export const getOne = (Model, ...excludedFields) =>
  catchAsync(async (req, res, next) => {
    // 1. Get document from model
    const doc = await Model.findByPk(req.params.id, {
      attributes: { exclude: excludedFields },
    });

    // 2. Check if model exist
    if (!doc) {
      return next(new AppError("No document found with this ID!", 404));
    }

    // 3. Send response
    res.status(200).json({
      status: "success",
      data: {
        doc,
      },
    });
  });

/**
 * Get all data in the database from a table
 * @param {Object} Model  -> Table
 * @returns Object
 */
export const getAll = (Model) =>
  catchAsync(async (req, res, next) => {
    // To allow for nested GET zone,user
    if (req.params.employeeId) req.query.employee_id = req.params.employeeId;
    if (req.params.timesheetId) req.query.timesheetId = req.params.timesheetId;

    // EXECUTE QUERY
    const features = new APIFeatures(Model, req.query)
      .filter()
      .ordered()
      .limitAttributes()
      .liked()
      .paginate();

    const docs = await features.query;

    // SEND RESPONSE
    res.status(200).json({
      status: "success",
      data: {
        page: features.page,
        count: docs.count,
        rows: docs.rows,
      },
    });
  });

/**
 * Update a single row in the database from a table
 * @param {Object} Model  -> Table
 * @param {Array} fields -> fields that are allowed to be updated
 * @returns Object
 */
export const updateOne = (Model, ...fields) =>
  catchAsync(async (req, res, next) => {
    // 1. Get document from model
    const doc = await Model.findByPk(req.params.id);

    // 2. Check if document exist
    if (!doc) {
      return next(new AppError("No document found with this ID!", 404));
    }

    // 3. Update document
    await Model.update(req.body, {
      where: { id: req.params.id },
      fields,
    });

    // 4. Reload document
    await doc.reload();

    // SEND RESPONSE
    res.status(201).json({
      status: "success",
      data: doc,
    });
  });
