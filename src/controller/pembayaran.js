const model = require('../model/pembayaran')

const getAllPembayaran = async (req, res) => {
    try {
        const rows = await model.getAllPembayaran();
        res.send({
            message: "GET ALL PEMBAYARAN SUKSES",
            data: rows
        })
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            serverMessage: error.message
        })
    }
}

const getPembayaran = async (req, res) => {
    const {idpembayaran} = req.params;
    try {
        const rows = await model.getPembayaran(idpembayaran);
        res.json({
            message: `GET PEMBAYARAN DENGAN ID ${idpembayaran} SUKSES`,
            data: rows
        })
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            serverMessage: error.message
        })
    }
}

const updateStatusPembayaran = async (req, res) => {
    const { idpembayaran } = req.params;

    try {
        await model.updateStatusPembayaran(idpembayaran);
        res.json({
            message: "UPDATE PEMBAYARAN SUKSES",
            data: {
                id: idpembayaran,
            }
        })
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            serverMessage: error.message
        })
    }
}

const deletePembayaran = async (req, res) => {
    const { idpembayaran } = req.params;

    try {
        await model.deletePembayaran(idpembayaran);
        res.json({
            message: "DELETE PEMBAYARAN SUKSES",
            data: {
                id: idpembayaran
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
    getAllPembayaran,
    getPembayaran,
    updateStatusPembayaran,
    deletePembayaran
}
