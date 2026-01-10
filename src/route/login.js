const express = require('express');
const route = express.Router();

const authController = require('../controller/auth')

route.post('/', authController.login);

module.exports = route;