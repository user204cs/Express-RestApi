const Student      = require("../models/Student");
const { students } = require("../data/db");

// Helpers locaux
const actifs   = () => students.filter((s) => !s.isDeleted);
const findById = (id) => students.find((s) => s.id === parseInt(id) && !s.isDeleted);

// GET /students  +  GET /students?filiere=Informatique
const getAll = (req, res) => {
  const { filiere } = req.query;
  const liste = filiere
    ? actifs().filter((s) => s.filiere.toLowerCase() === filiere.toLowerCase())
    : actifs();
  res.json({ count: liste.length, data: liste });
};

// GET /students/:id
const getById = (req, res) => {
  const student = findById(req.params.id);
  if (!student)
    return res.status(404).json({ error: "Étudiant introuvable." });
  res.json(student);
};

// POST /students
const create = (req, res) => {
  const errors = Student.validate(req.body);
  if (errors.length)
    return res.status(400).json({ errors });

  const student = new Student(req.body);
  students.push(student);
  res.status(201).json(student);
};

// PUT /students/:id
const update = (req, res) => {
  const student = findById(req.params.id);
  if (!student)
    return res.status(404).json({ error: "Étudiant introuvable." });

  const errors = Student.validate({ ...student, ...req.body });
  if (errors.length)
    return res.status(400).json({ errors });

  const { name, filiere, notes } = req.body;
  if (name)    student.name    = name;
  if (filiere) student.filiere = filiere;
  if (notes)   student.notes   = notes;

  res.json(student);
};

// DELETE /students/:id  →  soft delete
const remove = (req, res) => {
  const student = students.find((s) => s.id === parseInt(req.params.id));
  if (!student)
    return res.status(404).json({ error: "Étudiant introuvable." });
  if (student.isDeleted)
    return res.status(410).json({ error: "Étudiant déjà supprimé." });

  student.isDeleted = true;
  res.json({ message: `Étudiant #${student.id} supprimé .` });
};

module.exports = { getAll, getById, create, update, remove };