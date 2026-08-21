const express = require('express');
const router = express.Router();
const controller = require('../controllers/onibusController');

router.get('/', controller.listarOnibus);
router.post('/', controller.criarOnibus);
router.put('/:id', controller.atualizarOnibus);
router.delete('/:id', controller.deletarOnibus);

module.exports = router;