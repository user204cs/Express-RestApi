require("dotenv").config();
const mongoose = require("mongoose");
const Student = require("./models/Student");

const seedStudents = [
  { name: "Aïcha Benali",  filiere: "Informatique",  notes: [14, 16, 18, 15] },
  { name: "Mehdi Tazi",    filiere: "Informatique",  notes: [12, 10, 14, 11] },
  { name: "Sara El Fassi", filiere: "Mathématiques", notes: [18, 19, 17, 20] },
  { name: "Youssef Alami", filiere: "Mathématiques", notes: [8,  11,  9, 10] },
  { name: "Nadia Chraibi", filiere: "Physique",      notes: [13, 15, 14, 16] },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connecté à MongoDB.");

    // Vider la collection existante
    await Student.deleteMany({});
    console.log("🗑️  Anciennes données supprimées.");

    // Insérer les nouvelles données
    await Student.insertMany(seedStudents);
    console.log("🌱 Données initiales insérées avec succès !");

    process.exit(0);
  } catch (error) {
    console.error("❌ Erreur de seed :", error);
    process.exit(1);
  }
};

seedDB();