const express = require('express');
const router = express.Router();
const controller = require('../controllers/motoristaController');


router.get('/', controller.listarMotoristas);


router.post('/', controller.criarMotorista);


router.put('/:id', controller.atualizarMotorista);


router.delete('/:id', controller.deletarMotorista);

module.exports = router;