const express = require('express');
const route = express.Router();

const pembayaranController = require('../controller/pembayaran')

route.post('/', (req, res) => {
    return res.status(400).json({
        message: "Tidak dapat membuat pembayaran baru"
    })
});

route.get('/', pembayaranController.getAllPembayaran);

route.get('/:idpembayaran', pembayaranController.getPembayaran);

route.put('/:idpembayaran', pembayaranController.updateStatusPembayaran);

route.patch('/:idpembayaran', pembayaranController.updateStatusPembayaran);

route.delete('/:idpembayaran', pembayaranController.deletePembayaran);

module.exports = route;