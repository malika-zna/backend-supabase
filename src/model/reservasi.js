const sql = require('../config/db')

const getAllReservasi = async () => {
    const hasil = await sql `       SELECT * FROM RSVRESTO_RESERVASI`;
    return hasil;
}

const getReservasi = async (idreservasi) => {
    const hasil = await sql `       SELECT * FROM RSVRESTO_RESERVASI 
                                    WHERE idreservasi=${idreservasi}`;
    return hasil;
}

const createNewReservasi = async (body) => {
    const hasil = await sql `       INSERT INTO RSVRESTO_RESERVASI (idpelanggan, idmeja, tanggal_reservasi, waktu_mulai, waktu_selesai, status)
                                    VALUES(${body.idpelanggan}, ${body.idmeja}, '${body.tanggal_reservasi}', '${body.waktu_mulai}', '${body.waktu_selesai}', '${body.status}');`;
    return hasil;
}

const updateReservasi = async (body, idreservasi) => {
    const hasil = await sql `       UPDATE RSVRESTO_RESERVASI 
                                    SET idpelanggan=${body.idpelanggan}, idmeja=${body.idmeja}, tanggal_reservasi='${body.tanggal_reservasi}', 
                                    waktu_mulai='${body.waktu_mulai}', waktu_selesai='${body.waktu_selesai}', status='${body.status}'
                                    WHERE idreservasi=${idreservasi}`;
    return hasil;
}

const deleteReservasi = async (idreservasi) => {
    const hasil = await sql `       DELETE FROM RSVRESTO_RESERVASI
                                    WHERE idreservasi=${idreservasi}`;
    return hasil;
}

module.exports = {
    getAllReservasi,
    getReservasi,
    createNewReservasi,
    updateReservasi,
    deleteReservasi
}