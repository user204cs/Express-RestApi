let _nextId = 0;

class Student {
  constructor({ name, filiere, notes = [] }) {
    this.id        = _nextId++;
    this.name      = name;
    this.filiere   = filiere;
    this.notes     = notes;        // ex: [14, 16, 12]
    this.isDeleted = false;
    this.createdAt = new Date().toISOString();
  }

  // Moyenne individuelle de l'étudiant
  moyenne() {
    if (!this.notes.length) return 0;
    const sum = this.notes.reduce((acc, n) => acc + n, 0);
    return parseFloat((sum / this.notes.length).toFixed(2));
  }

  // Validation des données avant création
  static validate({ name, filiere, notes }) {
    const errors = [];

    if (!name || typeof name !== "string" || name.trim() === "")
      errors.push("Le champ 'name' est requis.");

    if (!filiere || typeof filiere !== "string" || filiere.trim() === "")
      errors.push("Le champ 'filiere' est requis.");

    if (notes !== undefined) {
      if (!Array.isArray(notes))
        errors.push("Le champ 'notes' doit être un tableau.");
      else if (notes.some((n) => typeof n !== "number" || n < 0 || n > 20))
        errors.push("Chaque note doit être un nombre entre 0 et 20.");
    }

    return errors; // tableau vide = valide
  }
}

module.exports = Student;