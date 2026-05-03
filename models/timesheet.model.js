export default (sequelize, DataTypes) => {
  const Timesheet = sequelize.define("Timesheet", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    workDone: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    startTime: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endTime: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    employeeId: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
    },
  });

  Timesheet.associate = (models) => {
    Timesheet.belongsTo(models.Employee, { foreignKey: "employeeId" });
  };

  return Timesheet;
};
