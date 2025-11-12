
const express = require('express');
const router = express.Router();
const controller = require('../controllers/professorController');

router.get('/', controller.listarTodos);


router.get('/departamento/:departamento', controller.listarPorDepartamento);

router.get('/:id', controller.buscarPorId);

router.put('/:id', controller.atualizar);

router.delete('/:id', controller.remova);

router.get('/:id/turmas', controller.listarTurmas);

router.post('/:id/turmas', controller.adicionarTurma);


module.exports = router;