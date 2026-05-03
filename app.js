import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import express, { json, urlencoded } from "express";
import morgan from "morgan";

import employeeRouter from "./routes/employee.routes.js";
import timeSheetRouter from "./routes/timesheet.routes.js";
import AppError from "./utils/appError.js";
import globalErrorHandler from "./controllers/error.controller.js";

const app = express();

// 1) GLOBAL MIDDLEWARES
// Serving static files
const __dirname = path.dirname(fileURLToPath(import.meta.url));
//app.use('/static',express.static(path.join(new URL('public', import.meta.url))));
app.use("/public", express.static(path.join(__dirname, "public")));

// Development logging
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// Body parser, reading data from body into req.body
app.use(json({ limit: "10kb" }));
app.use(urlencoded({ extended: true, limit: "10kb" }));

const corsOptions = {
  origin: process.env.API_ENDPOINT,
  credenttials: true,
};

app.use(cors(corsOptions));

app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  //console.log(req.cookies);
  next();
});

// ROUTES
app.use("/api/v1/employees", employeeRouter);
app.use("/api/v1/timesheets", timeSheetRouter);

// INVALID ROUTES
app.use((req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// GLOBAL ERROR HANDLER
app.use(globalErrorHandler);

export default app;
