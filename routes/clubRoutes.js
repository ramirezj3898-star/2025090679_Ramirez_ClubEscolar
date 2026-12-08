const express = require('express');
const router = express.Router();
const clubController = require('../controllers/clubController');

router.get('/', clubController.listar);
router.post('/', clubController.registrar);
router.put('/:id', clubController.actualizar);
router.delete('/:id', clubController.eliminar);

module.exports = router;
