const userModel = require('../models/user.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const getAllUsers = async (req, res) => {
    try {
        const allUsers = await userModel.getAllUsers()

        if (!allUsers || allUsers.length === 0) {
            return res.status(404).json({
                status : 404,
                success : false,
                message : "Tidak ada data user"
            })
        } return res.status(200).json({
            status : 200,
            success : true,
            message : "Menampilkan seluruh user",
            data : allUsers
        })

    } catch (error) {
        return res.status(500).json({
            status : 500,
            success : false,
            message : `Internal server error ${error.message}`            
        })
    }
}

const createUser = async (req, res) => {
    try {

        const {fullName, email, gender, country, phone, password } = req.body

        if (!fullName || !email || !gender || !country || !phone || !password  ) {
            return res.status(400).json({
                status : 400,
                success : false,
                message : "Semua field wajib diisi"                
            })
        }

        const saltRounds = 10
        const hashedPassword = await bcrypt.hash(password, saltRounds)

        const createdUser = await userModel.createUser(
            fullName,
            email,
            gender,
            country,
            phone,
            hashedPassword
        )

        if (createdUser.rowCount === 0) {
            return res.status(400).json({
                status : 400,
                success : false,
                message : "User gagal dibuat"
            })
        } return res.status(201).json({
            status : 201,
            success : true,
            message : "User berhasil dibuat",
            data : {fullName, email, gender, country, phone}
        })

    } catch (error) {
        return res.status(500).json({
            status : 500,
            success : false,
            message : `Internal server error ${error.message}`   
        })

    }
}

const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body

        if (!email || !password ) {
            return res.status(400).json({
                status : 400,
                success : false,
                message : "Email atau Password wajib diisi"
            })
        }

        const user = await userModel.getUserByEmail(email)

        if (!user || user.length === 0) {
            return res.status(400).json({
                status : 400,
                success : false,
                message : "Akun tidak ditemukan"
            })
        }

        const foundUser = user[0]

        const isMatch = await bcrypt.compare(password, foundUser.password)

        if (!isMatch) {
            return res.status(401).json({
                status : 401,
                success : false,
                message : "Password salah"
            })
        }
        
        const token = jwt.sign({userId : foundUser.user_id, email : foundUser.email}, 
            process.env.JWT_SECRET_KEY, 
            {expiresIn: process.env.JWT_EXPIRES_IN})
        
        return res.status(200).json({
            status : 200,
            success : true,
            message : "Login berhasil",
            data : {
                token,
                user : {
                    userId : foundUser.user_id,
                    fullName : foundUser.fullname,
                    email : foundUser.email,
                    gender : foundUser.gender,
                    country : foundUser.country,
                    phone : foundUser.phone,
                }
            }
        })

    } catch (error) {
        return res.status(500).json({
            status : 500,
            success : false,
            message : `Internal server error ${error.message}`               
        })

    }
}

module.exports = {
    getAllUsers,
    createUser,
    loginUser
}