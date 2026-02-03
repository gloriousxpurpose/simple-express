const express = require('express')
const app = express()

const config = require('./config')
const routes = require('./routes')

const cors = require('cors')

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.enable('trust proxy')

app.use(cors({
    origin : true,
    methods : ['GET', 'PUT', 'POST', 'DELETE'],
    allowedHeaders : ['Content-Type', 'Authorization'],
    credentials : true

}))

app.use('/', routes)

app.listen(config.port, () => {
    console.log(`Listening on port http://localhost:${config.port}`)
})  