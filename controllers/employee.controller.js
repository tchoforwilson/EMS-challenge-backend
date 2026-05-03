import { Op } from "sequelize";
import * as factory from "./handler.factory.js";
import database from "../config/database.js";
import catchAsync from "../utils/catchAsync.js";
import AppError from "../utils/appError.js";

const Employee = database.employee;
const Profession = database.profession;

const sequelize = database.sequelize;

const excludedFields = ["createdAt", "updatedAt"];

// fields considered for create and update
const employeeFields = [
  "name",
  "email",
  "phoneNumber",
  "dateOfBirth",
  "photo",
  "documentType",
  "documentUrl",
];

const professionFields = [
  "title",
  "department",
  "salary",
  "startDate",
  "endDate",
  "employeeId",
];

export const searchEmployees = catchAsync(async (req, res, next) => {
  const { name, email } = req.query;

  const whereClause = {};

  if (name) {
    whereClause.name = { [Op.like]: `%${name}%` };
  }
  if (email) {
    whereClause.email = { [Op.like]: `%${email}%` };
  }

  const employees = await Employee.findAll({
    where: whereClause,
  });

  res.status(200).json({
    status: "success",
    data: {
      employees,
    },
  });
});

export const createEmployee = catchAsync(async (req, res, next) => {
  // Check iif employee with same email already exists
  const existingEmployee = await Employee.findOne({
    where: {
      email: req.body.email,
    },
  });

  if (existingEmployee) {
    return next(new AppError("Employee with this email already exists", 400));
  }

  // start transaction
  const transaction = await sequelize.transaction();

  try {
    /**
     * 1. CREATE EMPLOYEE
     */
    const employee = await Employee.create(
      {
        name: req.body.name,
        email: req.body.email,
        phoneNumber: req.body.phoneNumber,
        dateOfBirth: req.body.dateOfBirth,
        photo: req.body.photo,
        documentType: req.body.documentType,
        documentUrl: req.body.documentUrl,
      },
      {
        fields: employeeFields,
        transaction,
      },
    );

    /**
     * 2. CREATE PROFESSION
     */
    const profession = await Profession.create(
      {
        title: req.body.title,
        department: req.body.department,
        salary: req.body.salary,
        startDate: req.body.startDate,
        endDate: req.body.endDate,
        employeeId: employee.id,
      },
      {
        fields: professionFields,
        transaction,
      },
    );

    // commit transaction
    await transaction.commit();

    return res.status(201).json({
      status: "success",
      data: {
        employee,
        profession,
      },
    });
  } catch (error) {
    // rollback only if transaction still active
    if (!transaction.finished) {
      await transaction.rollback();
    }

    return next(new AppError(error.message, 400));
  }
});

export const getAllEmployees = factory.getAll(Employee);
export const getEmployee = factory.getOne(Employee, ...excludedFields);

export const updateEmployee = catchAsync(async (req, res, next) => {
  /**
   * Multiple files:
   * - photo
   * - document
   */

  if (req.files) {
    // photo upload
    if (req.files.photo && req.files.photo.length > 0) {
      req.body.photo = req.files.photo[0].filename;
    }

    // document upload
    if (req.files.document && req.files.document.length > 0) {
      req.body.document_url = req.files.document[0].filename;
    }
  }

  // start transaction
  const transaction = await sequelize.transaction();

  try {
    /**
     * FIND EMPLOYEE
     */
    const employee = await Employee.findByPk(req.params.id, {
      transaction,
    });

    if (!employee) {
      await transaction.rollback();

      return next(new AppError("Employee not found", 404));
    }

    /**
     * FIND PROFESSION
     */
    const profession = await Profession.findOne({
      where: {
        employeeId: employee.id,
      },
      transaction,
    });

    /**
     * UPDATE EMPLOYEE
     */
    await employee.update(
      {
        name: req.body.name,
        email: req.body.email,
        phoneNumber: req.body.phoneNumber,
        dateOfBirth: req.body.dateOfBirth,

        ...(req.body.photo && {
          photo: req.body.photo,
        }),
        documentType: req.body.documentType,

        ...(req.body.documentUrl && {
          documentUrl: req.body.documentUrl,
        }),
      },
      {
        fields: employeeFields,
        transaction,
      },
    );

    /**
     * UPDATE PROFESSION
     */
    if (profession) {
      await profession.update(
        {
          title: req.body.title,
          department: req.body.department,
          salary: req.body.salary,
          startDate: req.body.startDate,
          endDate: req.body.endDate,
        },
        {
          fields: professionFields,
          transaction,
        },
      );
    }

    // commit transaction
    await transaction.commit();

    res.status(200).json({
      status: "success",
      data: {
        employee,
        profession,
      },
    });
  } catch (error) {
    // rollback only if transaction still active
    if (!transaction.finished) {
      await transaction.rollback();
    }

    return next(new AppError(error.message, 400));
  }
});
