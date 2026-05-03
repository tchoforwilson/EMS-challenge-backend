"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    // -----------------------------
    // 1. EMPLOYEES (14 rows)
    // -----------------------------
    const employees = Array.from({ length: 14 }).map((_, i) => ({
      id: Sequelize.UUIDV4 ? Sequelize.UUIDV4() : undefined,
      name: `Employee ${i + 1}`,
      email: `employee${i + 1}@mail.com`,
      phoneNumber: `6700000${i}`,
      dateOfBirth: "1995-01-01",
      photo: null,
      documentType: i % 3 === 0 ? "CV" : i % 3 === 1 ? "ID" : "PASSPORT",
      documentUrl: null,
      createdAt: now,
      updatedAt: now,
    }));

    await queryInterface.bulkInsert("Employees", employees);

    // -----------------------------
    // 2. PROFESSIONS (14 rows)
    // -----------------------------
    const professions = employees.map((emp, i) => ({
      id: Sequelize.UUIDV4 ? Sequelize.UUIDV4() : undefined,
      title: ["Developer", "Designer", "Manager"][i % 3],
      department: ["IT", "HR", "Finance"][i % 3],
      salary: 200000 + i * 10000,
      startDate: "2024-01-01",
      endDate: null,
      employeeId: emp.id,
      createdAt: now,
      updatedAt: now,
    }));

    await queryInterface.bulkInsert("Professions", professions);

    // -----------------------------
    // 3. TIMESHEETS (14 rows)
    // -----------------------------
    const timesheets = employees.map((emp, i) => ({
      id: Sequelize.UUIDV4 ? Sequelize.UUIDV4() : undefined,
      workDone: `Worked on task ${i + 1}`,
      startTime: new Date(2026, 0, i + 1, 8, 0, 0),
      endTime: new Date(2026, 0, i + 1, 17, 0, 0),
      employeeId: emp.id,
      createdAt: now,
      updatedAt: now,
    }));

    await queryInterface.bulkInsert("Timesheets", timesheets);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("Timesheets", null, {});
    await queryInterface.bulkDelete("Professions", null, {});
    await queryInterface.bulkDelete("Employees", null, {});
  },
};
