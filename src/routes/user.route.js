const userController = require('../controllers/user.controller')
const authMiddleware = require('../middlewares/auth.middleware')
const express = require('express')
const router = express.Router()

router.get('/users', authMiddleware.verifyToken, userController.getAllUsers)
router.post('/register', userController.createUser)
router.post('/login', userController.loginUser)

module.exports = router