require('dotenv').config()
const express = require('express');
const app = express();

const PORT = process.env.PORT || 4000;

const registRoute = require('./route/register');
const loginRoute = require('./route/login');

const pelangganRoute = require('./route/pelanggan');
const mejaRoute = require('./route/meja')
const pembayaranRoute = require('./route/pembayaran')
const reservasiRoute = require('./route/reservasi')

app.use(express.json());

app.use('/register', registRoute);
app.use('/login', loginRoute);

app.use('/pelanggan', pelangganRoute);
app.use('/meja', mejaRoute);
app.use('/pembayaran', pembayaranRoute);
app.use('/reservasi', reservasiRoute);
app.use('/', (req, res) => {
    return res.json({
        message: "Berhasil Terhubung"
    })
});

app.listen(PORT, ()=> {
    console.log(`server berjalan di port ${PORT}`);
})