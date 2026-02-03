const express = require('express')
const router = express.Router()

const routes = [
    require('../routes/user.route')
]

routes.forEach((route) => router.use(route))

module.exports = router