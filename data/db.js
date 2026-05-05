const Student = require("../models/Student");

const students = [
  new Student({ name: "Aïcha Benali",  filiere: "Informatique",  notes: [14, 16, 18, 15] }),
  new Student({ name: "Mehdi Tazi",    filiere: "Informatique",  notes: [12, 10, 14, 11] }),
  new Student({ name: "Sara El Fassi", filiere: "Mathématiques", notes: [18, 19, 17, 20] }),
  new Student({ name: "Youssef Alami", filiere: "Mathématiques", notes: [8,  11,  9, 10] }),
  new Student({ name: "Nadia Chraibi", filiere: "Physique",      notes: [13, 15, 14, 16] }),
];

module.exports = { students };