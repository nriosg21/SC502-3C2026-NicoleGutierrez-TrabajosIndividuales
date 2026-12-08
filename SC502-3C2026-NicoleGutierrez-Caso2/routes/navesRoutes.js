const router = require('express').Router();
const controller = require('../controllers/navesController');
router.get('/', controller.listar);
router.put('/:id/mision', controller.asignarMision);
module.exports = router;
