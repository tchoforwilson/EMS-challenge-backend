import { Router } from "express";
import * as employeeController from "../controllers/employee.controller.js";
import timesheetRouter from "./timesheet.routes.js";
import { uploadEmployeeFiles, processEmployeeFiles } from "../utils/upload.js";

const router = Router({ mergeParams: true });

// GET /zone/1/customers
router.use("/:employee_id/timeSheets", timesheetRouter);

router
  .route("/")
  .post(
    uploadEmployeeFiles,
    processEmployeeFiles("employees"),
    employeeController.createEmployee,
  )
  .get(employeeController.getAllEmployees);

router.route("/search").get(employeeController.searchEmployees);

router
  .route("/:id")
  .get(employeeController.getEmployee)
  .patch(
    uploadEmployeeFiles,
    processEmployeeFiles("employees"),
    employeeController.updateEmployee,
  );

export default router;
