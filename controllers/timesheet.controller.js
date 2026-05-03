import * as factory from "./handler.factory.js";
import database from "../config/database.js";

const TimeSheet = database.timesheet;

// fields considered for create and update
const fields = ["workDone", "startTime", "endTime", "employeeId"];

// exclude fields in query
const excludedFields = ["createdAt", "updatedAt"];

export const createTimeSheet = factory.createOne(TimeSheet, ...fields);
export const getAllTimeSheets = factory.getAll(TimeSheet);
export const getTimeSheet = factory.getOne(TimeSheet, ...excludedFields);
export const updateTimeSheet = factory.updateOne(TimeSheet, ...fields);
