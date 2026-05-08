const Student = require("../models/Student");
const { calculerMoyennePromo } = require("../services/statsService");
const { toCSV } = require("../utils/csvFormatter");

// GET /students  +  GET /students?filiere=Informatique
const getAll = async (req, res, next) => {
  try {
    const { filiere } = req.query;
    const query = { isDeleted: false };
    if (filiere) {
      // Case-insensitive regex match for filiere
      query.filiere = { $regex: new RegExp(`^${filiere}$`, 'i') };
    }
    const liste = await Student.find(query);
    res.json({ count: liste.length, data: liste });
  } catch (error) {
    next(error);
  }
};

// GET /students/:id
const getById = async (req, res, next) => {
  try {
    const student = await Student.findOne({ _id: req.params.id, isDeleted: false });
    if (!student)
      return res.status(404).json({ error: "Étudiant introuvable." });
    res.json(student);
  } catch (error) {
    next(error);
  }
};

// POST /students
const create = async (req, res, next) => {
  try {
    const errors = Student.validate(req.body);
    if (errors.length)
      return res.status(400).json({ errors });

    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (error) {
    next(error);
  }
};

// PUT /students/:id
const update = async (req, res, next) => {
  try {
    const student = await Student.findOne({ _id: req.params.id, isDeleted: false });
    if (!student)
      return res.status(404).json({ error: "Étudiant introuvable." });

    const errors = Student.validate({ ...student.toObject(), ...req.body });
    if (errors.length)
      return res.status(400).json({ errors });

    const { name, filiere, notes } = req.body;
    if (name)    student.name    = name;
    if (filiere) student.filiere = filiere;
    if (notes)   student.notes   = notes;
    
    await student.save();
    res.json(student);
  } catch (error) {
    next(error);
  }
};

// DELETE /students/:id  →  soft delete
const remove = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student)
      return res.status(404).json({ error: "Étudiant introuvable." });
    if (student.isDeleted)
      return res.status(410).json({ error: "Étudiant déjà supprimé." });

    student.isDeleted = true;
    await student.save();
    res.json({ message: `Étudiant #${student.id} supprimé.` });
  } catch (error) {
    next(error);
  }
};

// GET /students/stats/moyenne
const getStats = async (req, res, next) => {
  try {
    const students = await Student.find({ isDeleted: false });
    const stats = calculerMoyennePromo(students);
    res.json(stats);
  } catch (error) {
    next(error);
  }
};

// GET /students/export
const exportCSV = async (req, res, next) => {
  try {
    const students = await Student.find({ isDeleted: false });
    const csv = toCSV(students);
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", "attachment; filename=students.csv");
    res.send(csv);
  } catch (error) {
    next(error);
  }
};

module.exports = { getAll, getById, create, update, remove, getStats, exportCSV };
