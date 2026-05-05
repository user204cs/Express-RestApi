const express = require("express");
const router  = express.Router();
const ctrl    = require("../controllers/studentController");

// ⚠ /export et /stats/moyenne AVANT /:id
// Sans ça, Express lit "export" comme un id et appelle getById
router.get("/export",        ctrl.exportCSV);
router.get("/stats/moyenne", ctrl.getStats);

router.get   ("/",    ctrl.getAll);
router.get   ("/:id", ctrl.getById);
router.post  ("/",    ctrl.create);
router.put   ("/:id", ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;