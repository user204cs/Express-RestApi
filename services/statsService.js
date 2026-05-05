const calculerMoyennePromo = (students) => {
  const actifs = students.filter((s) => !s.isDeleted && s.notes.length > 0);
  if (!actifs.length) return { moyenne: 0, total: 0, details: [] };

  const details = actifs.map((s) => ({
    id:      s.id,
    name:    s.name,
    filiere: s.filiere,
    moyenne: s.moyenne(),
  }));

  const somme   = details.reduce((acc, s) => acc + s.moyenne, 0);
  const moyenne = parseFloat((somme / details.length).toFixed(2));

  // Répartition par filière
  const parFiliere = details.reduce((acc, s) => {
    if (!acc[s.filiere]) acc[s.filiere] = [];
    acc[s.filiere].push(s.moyenne);
    return acc;
  }, {});

  const filieres = Object.entries(parFiliere).map(([filiere, moyennes]) => ({
    filiere,
    effectif: moyennes.length,
    moyenne:  parseFloat((moyennes.reduce((a, b) => a + b, 0) / moyennes.length).toFixed(2)),
  }));

  return { moyenne, total: details.length, filieres, details };
};

const getMention = (moyenne) => {
  if (moyenne >= 16) return "Très bien";
  if (moyenne >= 14) return "Bien";
  if (moyenne >= 12) return "Assez bien";
  if (moyenne >= 10) return "Passable";
  return "Insuffisant";
};

module.exports = { calculerMoyennePromo, getMention };