import { Router } from "express";
import * as timeSheetController from "../controllers/timesheet.controller.js";

const router = Router();

router
  .route("/")
  .post(timeSheetController.createTimeSheet)
  .get(timeSheetController.getAllTimeSheets);
router
  .route("/:id")
  .get(timeSheetController.getTimeSheet)
  .patch(timeSheetController.updateTimeSheet);

export default router;
