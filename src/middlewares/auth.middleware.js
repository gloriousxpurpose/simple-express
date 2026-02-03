const jwt = require('jsonwebtoken')

const verifyToken = (req, res, next) => {
    try {

        const authHeader = req.headers.authorization

        if (!authHeader) {
            return res.status(401).json({
                status : 401,
                success : false,
                messsage : "Akses ditolak, Token tidak ditemukan"
            })
        }

        const token = authHeader.split(' ')[1]

        if (!token) {
            return res.status(401).json({
                status : 401,
                success : false,
                message : "Format token tidak valid"
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)

        req.user = decoded

        next()

    } catch (error) {
        return res.status(403).json({
            status : 403,
            success : false,
            message : "Autentikasi gagal"
        })
    }
}

module.exports = {
    verifyToken
}