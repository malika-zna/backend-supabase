const express = require('express');
const route = express.Router();

const pelangganController = require('../controller/pelanggan')

route.post('/', pelangganController.createNewPelanggan);

route.get('/', pelangganController.getAllPelanggan);

route.get('/:idpelanggan', pelangganController.getPelanggan);

route.put('/:idpelanggan', pelangganController.updatePelanggan);

route.patch('/:idpelanggan', pelangganController.updatePelanggan);

route.delete('/:idpelanggan', pelangganController.deletePelanggan);

module.exports = route;