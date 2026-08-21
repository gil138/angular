const express = require('express');
const router = express.Router();
const controller = require('../controllers/linhaController');

router.get('/', controller.listarLinhas);
router.post('/', controller.criarLinha);
router.put('/:id', controller.atualizarLinha);
router.delete('/:id', controller.deletarLinha);

module.exports = router;