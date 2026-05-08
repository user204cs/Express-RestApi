const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  filiere: {
    type: String,
    required: true,
    trim: true,
  },
  notes: {
    type: [Number],
    default: [],
  },
  isDeleted: {
    type: Boolean,
    default: false,
  }
}, {
  timestamps: true, // Automatically adds createdAt and updatedAt
  toJSON: { virtuals: true }, // Ensure virtuals or instance methods might be included if needed
});

// Instance method for moyenne
studentSchema.methods.moyenne = function() {
  if (!this.notes.length) return 0;
  const sum = this.notes.reduce((acc, n) => acc + n, 0);
  return parseFloat((sum / this.notes.length).toFixed(2));
};

// Virtual id to support old references to .id
studentSchema.virtual('id').get(function() {
  return this._id.toHexString();
});

// Validation des données (custom static method preserved)
studentSchema.statics.validate = function({ name, filiere, notes }) {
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
};

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;