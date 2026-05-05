const { getMention } = require("../services/statsService");

const toCSV = (students) => {
  const actifs = students.filter((s) => !s.isDeleted);

  const header = ["id", "name", "filiere", "notes", "moyenne", "mention", "createdAt"].join(",");

  const rows = actifs.map((s) => {
    const moy    = s.moyenne();
    const escape = (val) => {
      const str = String(val);
      return str.includes(",") || str.includes('"') ? `"${str.replace(/"/g, '""')}"` : str;
    };
    return [
      s.id,
      escape(s.name),
      escape(s.filiere),
      `"${s.notes.join("|")}"`,
      moy,
      getMention(moy),
      s.createdAt,
    ].join(",");
  });

  return [header, ...rows].join("\n");
};

module.exports = { toCSV };