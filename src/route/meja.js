const express = require('express');
const route = express.Router();

const mejaController = require('../controller/meja')

route.post('/', mejaController.createNewMeja);

route.get('/', mejaController.getAllMeja);

route.get('/:idmeja', mejaController.getMeja);

route.put('/:idmeja', mejaController.updateMeja);

route.patch('/:idmeja', mejaController.updateMeja);

route.delete('/:idmeja', mejaController.deleteMeja);

module.exports = route;