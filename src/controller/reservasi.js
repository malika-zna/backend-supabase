const model = require('../model/reservasi')

const getAllReservasi = async (req, res) => {
    try {
        const rows = await model.getAllReservasi();
        res.json({
            message: "GET ALL RESERVASI SUKSES",
            data: rows
        })
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            serverMessage: error.message
        })
    }
}

const getReservasi = async (req, res) => {
    const {idreservasi} = req.params;
    try {
        const rows = await model.getReservasi(idreservasi);
        res.json({
            message: `GET RESERVASI DENGAN ID ${idreservasi} SUKSES`,
            data: rows
        })
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            serverMessage: error.message
        })
    }
}

const createNewReservasi = async (req, res) => {
    // pakai {} karena req itu object
    const {body} = req;

    if (!body.idpelanggan || !body.idmeja || !body.tanggal_reservasi || !body.waktu_mulai || !body.waktu_selesai || !body.status) {
        res.status(400).json({
            message: "Request anda tidak lengkap/salah",
            serverMessage: error.message
})
    }

    try {
        await model.createNewReservasi(body);
        res.json({
            message: "CREATE NEW RESERVASI SUKSES",
            data: body
        })
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            serverMessage: error.message
        })
    }
}

const updateReservasi = async (req, res) => {
    const {idreservasi} = req.params;
    const {body} = req;

    if (!body.idpelanggan || !body.idmeja || !body.tanggal_reservasi || !body.waktu_mulai || !body.waktu_selesai || !body.status) {
        return res.status(400).json({
            message: "Request anda tidak lengkap atau salah",
        })
    }

    try {
        await model.updateReservasi(body, idreservasi);
        res.json({
            message: "UPDATE RESERVASI SUKSES",
            data: {
                id: idreservasi,
                ...body
            }
        })
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            serverMessage: error.message
        })
    }
}

const deleteReservasi = async (req, res) => {
    const {idreservasi} = req.params;

    try {
        await model.deleteReservasi(idreservasi);
        res.json({
            message: "DELETE RESERVASI SUKSES",
            data: {
                id: idreservasi
            }
        })
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            serverMessage: error.message
        })
    }
}

module.exports = {
    getAllReservasi,
    getReservasi,
    createNewReservasi,
    updateReservasi,
    deleteReservasi
}
