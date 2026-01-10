const express = require('express');
const route = express.Router();

const authController = require('../controller/auth')

route.post('/', authController.register);

module.exports = route;