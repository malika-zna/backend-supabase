const sql = require('../config/db')

const createNewUser = async (body) => {
    const hasil = await sql`    INSERT INTO AUTH_USER
                                (email, password)
                                VALUES(${body.email}, ${body.password});`;
    return hasil;
}

const getUserByEmail = async (email) => {
    const user = await sql`     SELECT * FROM AUTH_USER WHERE email = ${email}`;
    return user[0];
}

module.exports = {
    createNewUser,
    getUserByEmail
}