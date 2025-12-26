const sql = require('../config/db')

const getAllMeja = async () => {
    const hasil = await sql`    SELECT * FROM RSVRESTO_MEJA`;
    return hasil;
}

const getMeja = async (idmeja) => {
    const hasil = await sql`    SELECT * FROM RSVRESTO_MEJA WHERE idmeja=${idmeja}`;
    return hasil;
}

const createNewMeja = async (body) => {
    const hasil = await sql`    INSERT INTO RSVRESTO_MEJA
                                (nomor_meja, kapasitas, lokasi, status)
                                VALUES(${body.nomor_meja}, ${body.kapasitas}, '${body.lokasi}', '${body.status}');`;
    return hasil;
}

const updateMeja = async (body, idmeja) => {
    const hasil = await sql`    UPDATE RSVRESTO_MEJA 
                                SET nomor_meja=${body.nomor_meja}, kapasitas=${body.kapasitas}, lokasi='${body.lokasi}', status='${body.status}'
                                WHERE idmeja=${idmeja}; `;
    return hasil;
}

const deleteMeja = async (idmeja) => {
    const hasil = await sql`    DELETE FROM RSVRESTO_MEJA
                                WHERE idmeja=${idmeja}`;
    return hasil;
}

module.exports = {
    getAllMeja,
    getMeja,
    createNewMeja,
    updateMeja,
    deleteMeja
}