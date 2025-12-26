const express = require('express');
const route = express.Router();

const reservasiController = require('../controller/reservasi')

route.post('/', reservasiController.createNewReservasi);

route.get('/', reservasiController.getAllReservasi);

route.get('/:idreservasi', reservasiController.getReservasi);

route.put('/:idreservasi', reservasiController.updateReservasi);

route.patch('/:idreservasi', reservasiController.updateReservasi);

route.delete('/:idreservasi', reservasiController.deleteReservasi);

module.exports = route;