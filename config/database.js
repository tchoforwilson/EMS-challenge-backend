import { DataTypes, Sequelize } from "sequelize";
import config from "./config.js";
import Employee from "../models/employee.model.js";
import Profession from "../models/profession.model.js";
import Timesheet from "../models/timesheet.model.js";

// Configuring database connection
const sequelize = new Sequelize(config.database, config.user, config.password, {
  host: config.host,
  dialect: "mysql",
  pool: {
    max: config.pool.max,
    min: config.pool.min,
    acquire: config.pool.acquire,
    idle: config.pool.idle,
  },
});

// define a database object that will contain all tables
const database = {};
database.Sequelize = Sequelize;
database.sequelize = sequelize;

/** ******************************* */
/** **********CREATE TABLES******** */
/** ******************************* */
database.employee = Employee(sequelize, DataTypes);
database.profession = Profession(sequelize, DataTypes);
database.timesheet = Timesheet(sequelize, DataTypes);

export default database;
