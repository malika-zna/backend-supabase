const sql = require('../config/db')

const getAllPembayaran = async () => {
    const hasil = await sql `       SELECT * FROM RSVRESTO_PEMBAYARAN`;
    return hasil;
}

const getPembayaran = async (idpembayaran) => {
    const hasil = await sql `       SELECT * FROM RSVRESTO_PEMBAYARAN 
                                    WHERE idpembayaran=${idpembayaran}`;
    return hasil;
}

// const createNewPembayaran = async (body) => {
//     const hasil = await sql `     INSERT INTO RSVRESTO_PEMBAYARAN (idpembayaran, nama, nomor_telepon, email) 
//                         VALUES ('${body.idpembayaran}', '${body.nama}', '${body.nomor_telepon}', '${body.email}')`;
//     return hasil;
// }

const updateStatusPembayaran = async (idpembayaran) => {
    const hasil = await sql `       UPDATE RSVRESTO_PEMBAYARAN 
                                    SET status='Lunas'
                                    WHERE idpembayaran=${idpembayaran}`;
    return hasil;
}

const deletePembayaran = async (idpembayaran) => {
    const hasil = await sql `       DELETE FROM RSVRESTO_PEMBAYARAN
                                    WHERE idpembayaran=${idpembayaran}`;
    return hasil;
}

module.exports = {
    getAllPembayaran,
    getPembayaran,
    // createNewPembayaran,
    updateStatusPembayaran,
    deletePembayaran
}