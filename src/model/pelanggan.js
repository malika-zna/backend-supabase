const sql = require('../config/db')

const getAllPelanggan = async () => {
    const hasil = await sql `       SELECT * FROM RSVRESTO_PELANGGAN`;
    return hasil;
}

const getPelanggan = async (idpelanggan) => {
    const hasil = await sql `       SELECT * FROM RSVRESTO_PELANGGAN WHERE idpelanggan=${idpelanggan}`;
    return hasil;
}

const createNewPelanggan = async (body) => {
    const hasil = await sql `       INSERT INTO RSVRESTO_PELANGGAN (idpelanggan, nama, nomor_telepon, email) 
                                    VALUES ('${body.idpelanggan}', '${body.nama}', '${body.nomor_telepon}', '${body.email}')`;
    return hasil;
}

const updatePelanggan = async (body, idpelanggan) => {
    const hasil = await sql `       UPDATE RSVRESTO_PELANGGAN 
                                    SET nama='${body.nama}', nomor_telepon='${body.nomor_telepon}', email='${body.email}'
                                    WHERE idpelanggan=${idpelanggan}`;
    return hasil;
}

const deletePelanggan = async (idpelanggan) => {
    const hasil = await sql `       DELETE FROM RSVRESTO_PELANGGAN
                                    WHERE idpelanggan=${idpelanggan}`;
    return hasil;
}

module.exports = {
    getAllPelanggan,
    getPelanggan,
    createNewPelanggan,
    updatePelanggan,
    deletePelanggan
}