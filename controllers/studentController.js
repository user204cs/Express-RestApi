const { calculerMoyennePromo } = require("../services/statsService");
const { toCSV }                = require("../utils/csvFormatter");

// ... (getAll, getById, create, update, remove inchangés)

// GET /students/stats/moyenne
const getStats = (req, res) => {
  const stats = calculerMoyennePromo(students);
  res.json(stats);
};

// GET /students/export
const exportCSV = (req, res) => {
  const csv = toCSV(students);
  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", "attachment; filename=students.csv");
  res.send(csv);
};

module.exports = { getAll, getById, create, update, remove, getStats, exportCSV };