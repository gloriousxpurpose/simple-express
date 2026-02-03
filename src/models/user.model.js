const pool = require('../database/connection')
const { v4: uuidv4 } = require('uuid')

const getAllUsers = () =>
    new Promise((resolve, reject) => {
        const sql = `SELECT user_id, fullname, email, gender, country, phone FROM users`
        pool.query(sql)
            .then(res => resolve(res.rows))
            .catch(err => reject(err))
    })

const createUser = (fullName, email, gender, country, phone, password) => 
    new Promise((resolve, reject) => {
        const sql = `INSERT into users(user_id, fullname, email, gender, country, phone, password) VALUES($1, $2, $3, $4, $5, $6, $7)`
        const values = [uuidv4(), fullName, email, gender, country, phone, password]
        pool.query(sql, values)
            .then(res => resolve(res))
            .catch(err => reject(err))
    })

const getUserByEmail = (email) =>
    new Promise((resolve, reject) => {
        const sql = `SELECT * FROM users WHERE email = $1`
        const values = [email]
        pool.query(sql, values)
            .then(res => resolve(res.rows))
            .catch(err => reject(err))
    })

module.exports = {
    getAllUsers,
    createUser,
    getUserByEmail
}