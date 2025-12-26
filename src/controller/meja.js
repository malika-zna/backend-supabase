const model = require('../model/meja')

const getAllMeja = async (req, res) => {
    try {
        const rows = await model.getAllMeja();
        res.json({
            message: "GET ALL MEJA SUKSES",
            data: rows
        })
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            serverMessage: error.message
        })
    }
}

const getMeja = async (req, res) => {
    const {idmeja} = req.params;
    try {
        const rows = await model.getMeja(idmeja);
        res.json({
            message: `GET MEJA DENGAN ID ${idmeja} SUKSES`,
            data: rows
        })
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            serverMessage: error.message
        })
    }
}

const createNewMeja = async (req, res) => {
    // pakai {} karena req itu object
    const {body} = req;

    if (body.nomor_meja || body.kapasitas || body.lokasi || body.status) {
        res.status(400).json({
            message: "Request anda tidak lengkap atau salah",
            serverMessage: error.message
        })
    }

    try {
        await model.createNewMeja(body);
        res.json({
            message: "CREATE NEW MEJA SUKSES",
            data: body
        })
    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            serverMessage: error.message
        })
    }
}

const updateMeja = async (req, res) => {
    const {idmeja} = req.params;
    const {body} = req;

    if (body.nomor_meja || body.kapasitas || body.lokasi || body.status) {
        return res.status(400).json({
            message: "Request anda tidak lengkap atau salah",
        })
    }

    try {
        await model.updateMeja(body, idmeja);
        res.json({
            message: "UPDATE MEJA SUKSES",
            data: {
                id: idmeja,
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

const deleteMeja = async (req, res) => {
    const {idmeja} = req.params;

    try {
        await model.deleteMeja(idmeja);
        res.json({
            message: "DELETE MEJA SUKSES",
            data: {
                id: idmeja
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
    getAllMeja,
    getMeja,
    createNewMeja,
    updateMeja,
    deleteMeja
}
