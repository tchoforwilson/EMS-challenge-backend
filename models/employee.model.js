export default (sequelize, DataTypes) => {
  const Employee = sequelize.define("Employee", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(30),
      allowNull: false,
      unique: true,
    },
    phoneNumber: {
      type: DataTypes.STRING(12),
    },
    dateOfBirth: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    photo: {
      type: DataTypes.TEXT,
    },
    documentType: {
      type: DataTypes.ENUM("CV", "ID", "PASSPORT"),
    },
    documentUrl: {
      type: DataTypes.TEXT,
    },
  });

  Employee.associate = (models) => {
    Employee.hasOne(models.Profession, { foreignKey: "employeeId" });
    Employee.hasMany(models.Timesheet, { foreignKey: "employeeId" });
  };

  return Employee;
};
