const model = require('../model/pelanggan')

const getAllPelanggan = async (req, res) => {
    try {
        const rows = await model.getAllPelanggan();
        res.json({
            message: "GET ALL PELANGGAN SUKSES",
            data: rows
        })
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            serverMessage: error.message
        })
    }
}

const getPelanggan = async (req, res) => {
    const {idpelanggan} = req.params;
    try {
        const rows = await model.getPelanggan(idpelanggan);
        res.json({
            message: `GET PELANGGAN DENGAN ID ${idpelanggan} SUKSES`,
            data: rows
        })
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            serverMessage: error.message
        })
    }
}

const createNewPelanggan = async (req, res) => {
    // pakai {} karena req itu object
    const {body} = req;

    if (!body.nama || !body.nomor_telepon || !body.email) {
        res.status(400).json({
            message: "Request anda tidak lengkap/salah",
            serverMessage: error.message
        })
    }

    try {
        await model.createNewPelanggan(body);
        res.json({
            message: "CREATE NEW PELANGGAN SUKSES",
            data: body
        })
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            serverMessage: error.message
        })
    }
}

const updatePelanggan = async (req, res) => {
    const {idpelanggan} = req.params;
    const {body} = req;

    if (!body.nama || !body.nomor_telepon || !body.email) {
        return res.status(400).json({
            message: "Request anda tidak lengkap atau salah",
        })
    }

    try {
        await model.updatePelanggan(body, idpelanggan);
        res.json({
            message: "UPDATE PELANGGAN SUKSES",
            data: {
                id: idpelanggan,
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

const deletePelanggan = async (req, res) => {
    const {idpelanggan} = req.params;

    try {
        await model.deletePelanggan(idpelanggan);
        res.json({
            message: "DELETE PELANGGAN SUKSES",
            data: {
                id: idpelanggan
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
    getAllPelanggan,
    getPelanggan,
    createNewPelanggan,
    updatePelanggan,
    deletePelanggan
}
